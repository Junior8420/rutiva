import {
  createLocalJWKSet,
  decodeProtectedHeader,
  jwtVerify,
} from "jose";
import type { JWK, JWTPayload } from "jose";
import type { RequestHandler } from "express";
import { ApiError } from "./errors.js";

/**
 * URL del proyecto Supabase. Se toma de SUPABASE_URL y por defecto apunta al
 * proyecto de Rutiva; el JWKS y el issuer se derivan de ahí.
 */
const SUPABASE_URL = (
  process.env.SUPABASE_URL ?? "https://vwxhdhjhkjlbflhxwubc.supabase.co"
).replace(/\/+$/, "");

const ISSUER = `${SUPABASE_URL}/auth/v1`;
const JWKS_URL = `${ISSUER}/.well-known/jwks.json`;
const AUDIENCE = "authenticated";

// Supabase Auth usa ES256 (clave ECC) y, en proyectos legacy, RS256.
// Restringir algoritmos evita que un token negocie alg/ none.
const ALLOWED_ALGORITHMS = ["ES256", "RS256"] as const;

type JwksCache = { keys: JWK[]; byKid: Map<string, JWK> };

let jwksCache: JwksCache | null = null;
let jwksRequest: Promise<JWK[]> | null = null;

async function fetchJwks(): Promise<JWK[]> {
  let response: Response;
  try {
    response = await fetch(JWKS_URL, {
      headers: { accept: "application/json" },
      // Tope para que una Supabase lenta no cuelgue las peticiones autenticadas.
      signal: AbortSignal.timeout(5_000),
    });
  } catch {
    throw new ApiError(
      503,
      "AUTH_JWKS_UNAVAILABLE",
      "No se pudo contactar al JWKS de Supabase (timeout o red)"
    );
  }

  if (!response.ok) {
    throw new ApiError(
      503,
      "AUTH_JWKS_UNAVAILABLE",
      `No se pudo cargar el JWKS de Supabase (${response.status})`
    );
  }

  const body = (await response.json()) as { keys?: JWK[] };
  if (!Array.isArray(body.keys) || body.keys.length === 0) {
    throw new ApiError(
      503,
      "AUTH_JWKS_UNAVAILABLE",
      "El JWKS de Supabase no devolvió claves"
    );
  }

  jwksCache = {
    keys: body.keys,
    byKid: new Map(
      body.keys
        .filter((key): key is JWK & { kid: string } => typeof key.kid === "string")
        .map((key) => [key.kid, key])
    ),
  };

  return body.keys;
}

/** Devuelve el JWKS en caché; única petición en vuelo se comparte. */
function getJwks(): Promise<JWK[]> {
  if (jwksCache) return Promise.resolve(jwksCache.keys);
  if (!jwksRequest) {
    jwksRequest = fetchJwks().finally(() => {
      jwksRequest = null;
    });
  }
  return jwksRequest;
}

/** Recarga forzada: se usa cuando el kid del token no está en caché. */
async function refreshJwks(): Promise<JWK[]> {
  jwksRequest = null;
  return fetchJwks();
}

export type VerifyToken = (token: string) => Promise<JWTPayload>;

const unauthorizedError = () =>
  new ApiError(401, "UNAUTHORIZED", "Token de acceso inválido o ausente");

function extractBearerToken(
  header: string | string[] | undefined
): string | null {
  if (typeof header !== "string") return null;
  const parts = header.trim().split(/\s+/);
  if (parts.length !== 2 || parts[0].toLowerCase() !== "bearer") return null;
  return parts[1].length > 0 ? parts[1] : null;
}

/**
 * Verifica un JWT de Supabase Auth contra el JWKS público.
 *
 * - Firma, issuer (`https://<ref>.supabase.co/auth/v1`) y audience
 *   (`authenticated`) se validan con `jose`.
 * - El JWKS se cachea en memoria; si el `kid` del token no está, se recarga
 *   una vez (rotación de claves) antes de declarar el token inválido.
 * - Nunca se registra el token ni el secreto del proyecto.
 */
export async function verifySupabaseToken(token: string): Promise<JWTPayload> {
  let header: ReturnType<typeof decodeProtectedHeader>;
  try {
    header = decodeProtectedHeader(token);
  } catch {
    // No es un JWT (p. ej. "basura"): 401 sin tocar la red.
    throw unauthorizedError();
  }

  const verify = (keys: JWK[]) =>
    jwtVerify(token, createLocalJWKSet({ keys }), {
      issuer: ISSUER,
      audience: AUDIENCE,
      algorithms: [...ALLOWED_ALGORITHMS],
    });

  let payload: JWTPayload;

  // Si el JWKS no carga, es un fallo del servidor (503), no un token inválido.
  const keys = await getJwks();

  try {
    ({ payload } = await verify(keys));
  } catch {
    const kid = header.kid;
    const kidKnown =
      typeof kid === "string" && jwksCache?.byKid.has(kid) === true;

    if (kidKnown) {
      // La clave existe pero la firma o los claims no cuadran: token inválido.
      throw unauthorizedError();
    }

    // kid desconocido (rotación de claves o caché obsoleta): recarga una vez.
    try {
      ({ payload } = await verify(await refreshJwks()));
    } catch (error) {
      if (error instanceof ApiError && error.status === 503) throw error;
      throw unauthorizedError();
    }
  }

  if (typeof payload.sub !== "string" || payload.sub.length === 0) {
    throw unauthorizedError();
  }

  return payload;
}

/**
 * Construye los middlewares de autenticación sobre un verificador.
 * app.ts usa el JWKS real por defecto; los tests inyectan un stub.
 */
export function createAuthMiddleware(verifyToken: VerifyToken = verifySupabaseToken) {
  const requireAuth: RequestHandler = async (req, _res, next) => {
    const token = extractBearerToken(req.headers.authorization);

    if (!token) {
      next(
        new ApiError(
          401,
          "UNAUTHORIZED",
          "Falta el token de acceso (Authorization: Bearer <token>)"
        )
      );
      return;
    }

    try {
      const payload = await verifyToken(token);
      req.user = payload;
      req.userId = payload.sub;
      next();
    } catch (error) {
      // Un JWKS inaccesible es fallo del servidor, no token inválido.
      if (error instanceof ApiError && error.status === 503) {
        next(error);
        return;
      }
      next(unauthorizedError());
    }
  };

  const optionalAuth: RequestHandler = async (req, _res, next) => {
    const token = extractBearerToken(req.headers.authorization);

    if (!token) {
      next();
      return;
    }

    try {
      req.userId = (await verifyToken(token)).sub;
    } catch {
      // Sin token válido la petición sigue siendo anónima.
    }

    next();
  };

  return { requireAuth, optionalAuth };
}

const defaultAuth = createAuthMiddleware();

/** Exige JWT válido y deja el id del usuario en req.userId. */
export const authRequired = defaultAuth.requireAuth;

/** Identifica al usuario si hay token válido; nunca falla por autenticación. */
export const optionalAuth = defaultAuth.optionalAuth;

declare global {
  namespace Express {
    interface Request {
      userId?: string;
      /** Payload JWT completo (para metadatos del autor, p. ej. user_metadata). */
      user?: JWTPayload;
    }
  }
}