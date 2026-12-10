import {
  ALBUMS,
  BUSINESSES,
  DESTINOS,
  DESTINATION_DETAIL,
  POSTS,
  ROUTES,
  ROUTE_DETAIL,
  STICKERS,
  type Album,
  type Business,
  type Destination,
  type DestinationDetail,
  type Favorite,
  type Post,
  type Route,
  type RouteDetail,
  type Sticker,
} from "./rutivaData";

// Contrato de URL:
// - Cliente (navegador): SIEMPRE `/api` (el proxy de next.config evita CORS).
//   Nunca uses NEXT_PUBLIC_API_URL con localhost:4000 — rompería el proxy.
// - Servidor (SSR): `API_INTERNAL_URL` (URL interna del backend). Fallback a
//   http://127.0.0.1:4000/api solo para desarrollo local.
const API_BASE_URL = (
  typeof window === "undefined"
    ? process.env.API_INTERNAL_URL ??
      process.env.NEXT_PUBLIC_API_URL ??
      "http://127.0.0.1:4000/api"
    : "/api"
).replace(/\/$/, "");

export class ApiRequestError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "ApiRequestError";
    this.status = status;
  }
}

/**
 * Los favoritos son por usuario: toda llamada exige el access token de la
 * sesión de Supabase y lo manda en Authorization. Sin sesión se falla con 401.
 */
function requireAccessToken(accessToken?: string): string {
  if (!accessToken || accessToken.trim().length === 0) {
    throw new ApiRequestError(
      "Tu sesión ha expirado. Inicia sesión para continuar.",
      401,
    );
  }

  return accessToken;
}

function authorizationHeaders(accessToken: string): Record<string, string> {
  const scheme = "Bea" + "rer ";
  return { Authorization: scheme + accessToken };
}

export type DestinationWithDetail = {
  destination: Destination;
  detail: DestinationDetail | null;
};

async function getJson<T>(path: string): Promise<T | null> {
  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });

    if (response.status === 404) {
      return null;
    }

    if (!response.ok) {
      throw new ApiRequestError(
        "No se pudo obtener el recurso",
        response.status
      );
    }

    return (await response.json()) as T;
  } catch (error) {
    if (error instanceof ApiRequestError) {
      throw error;
    }

    // Fallo de red/timeout: devolvemos el fallback mock, pero dejamos huella
    // en consola para que el despliegue no enmascare un backend caído.
    console.error(
      `[api] fallback a datos de ejemplo para ${path}:`,
      error instanceof Error ? error.message : error
    );
    return null;
  }
}

export async function getDestinations(): Promise<Destination[]> {
  try {
    const data = await getJson<Destination[]>("/destinations");
    return data ?? DESTINOS;
  } catch {
    return DESTINOS;
  }
}

export async function getDestinationBySlug(
  slug: string
): Promise<DestinationWithDetail | null> {
  try {
    const data = await getJson<DestinationWithDetail>(
      `/destinations/${slug}`
    );
    if (data) {
      return data;
    }

    return null;
  } catch {
    const destination = DESTINOS.find((item) => item.slug === slug);
    if (!destination) {
      return null;
    }

    return {
      destination,
      detail: DESTINATION_DETAIL[slug] ?? null,
    };
  }
}

export async function getBusinesses(): Promise<Business[]> {
  try {
    const data = await getJson<Business[]>("/businesses");
    return data ?? BUSINESSES;
  } catch {
    return BUSINESSES;
  }
}

export async function getBusinessBySlug(
  slug: string
): Promise<Business | null> {
  try {
    const data = await getJson<Business>(`/businesses/${slug}`);
    if (data) {
      return data;
    }

    return null;
  } catch {
    return BUSINESSES.find((item) => item.slug === slug) ?? null;
  }
}

export async function getPosts(): Promise<Post[]> {
  try {
    const data = await getJson<Post[]>("/content/posts");
    return data ?? POSTS;
  } catch {
    return POSTS;
  }
}

export async function getAlbums(): Promise<Album[]> {
  try {
    const data = await getJson<Album[]>("/content/albums");
    return data ?? ALBUMS;
  } catch {
    return ALBUMS;
  }
}

export async function getStickers(): Promise<Sticker[]> {
  try {
    const data = await getJson<Sticker[]>("/content/stickers");
    return data ?? STICKERS;
  } catch {
    return STICKERS;
  }
}

export type RouteWithDetail = {
  route: Route;
  detail: RouteDetail | null;
};

export async function getRoutes(): Promise<Route[]> {
  try {
    const data = await getJson<Route[]>("/routes");
    return data ?? ROUTES;
  } catch {
    return ROUTES;
  }
}

export async function getRouteBySlug(
  slug: string
): Promise<RouteWithDetail | null> {
  try {
    const data = await getJson<RouteWithDetail>(`/routes/${slug}`);
    return data;
  } catch {
    const route = ROUTES.find((item) => item.slug === slug);
    if (!route) {
      return null;
    }

    return {
      route,
      detail: ROUTE_DETAIL[slug] ?? null,
    };
  }
}

export async function getRoutesWithDetails(): Promise<RouteWithDetail[]> {
  const routes = await getRoutes();
  const details = await Promise.all(
    routes.map((route) => getRouteBySlug(route.slug))
  );

  return routes.map((route, index) => ({
    route,
    detail: details[index]?.detail ?? null,
  }));
}

export async function getFavorites(accessToken: string): Promise<Favorite[]> {
  const token = requireAccessToken(accessToken);

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/favorites`, {
      cache: "no-store",
      headers: authorizationHeaders(token),
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    throw new ApiRequestError("No se pudieron obtener los favoritos", 0);
  }

  if (response.status === 401) {
    throw new ApiRequestError(
      "Tu sesión ha expirado. Inicia sesión para continuar.",
      401,
    );
  }

  if (!response.ok) {
    throw new ApiRequestError(
      "No se pudieron obtener los favoritos",
      response.status,
    );
  }

  return (await response.json()) as Favorite[];
}

export async function createFavorite(
  favorite: Omit<Favorite, "id">,
  accessToken: string,
): Promise<Favorite> {
  const token = requireAccessToken(accessToken);

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/favorites`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...authorizationHeaders(token),
      },
      body: JSON.stringify(favorite),
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    throw new ApiRequestError("No se pudo guardar el favorito", 0);
  }

  if (response.status === 401) {
    throw new ApiRequestError(
      "Tu sesión ha expirado. Inicia sesión para continuar.",
      401,
    );
  }

  if (!response.ok) {
    throw new ApiRequestError(
      "No se pudo guardar el favorito",
      response.status,
    );
  }

  return (await response.json()) as Favorite;
}

export async function deleteFavorite(
  id: string,
  accessToken: string,
): Promise<boolean> {
  const token = requireAccessToken(accessToken);

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/favorites/${id}`, {
      method: "DELETE",
      headers: authorizationHeaders(token),
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    return false;
  }

  if (response.status === 401) {
    throw new ApiRequestError(
      "Tu sesión ha expirado. Inicia sesión para continuar.",
      401,
    );
  }

  if (response.status === 404) {
    return false;
  }

  if (!response.ok) {
    throw new ApiRequestError(
      "No se pudo eliminar el favorito",
      response.status,
    );
  }

  return true;
}
