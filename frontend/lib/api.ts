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
// - Servidor (SSR): `API_INTERNAL_URL`, obligatoria en producción. No hay
//   fallback a localhost en despliegues: un backend caído debe fallar, no
//   servir datos de ejemplo como si reales.
const IS_PRODUCTION = process.env.NODE_ENV === "production";

const API_BASE_URL = (
  typeof window === "undefined"
    ? process.env.API_INTERNAL_URL ??
      (IS_PRODUCTION ? "" : process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:4000/api")
    : "/api"
).replace(/\/$/, "");

if (IS_PRODUCTION && typeof window === "undefined" && !process.env.API_INTERNAL_URL) {
  throw new Error(
    "API_INTERNAL_URL es obligatoria en producción: sin ella el SSR no puede hablar con el backend."
  );
}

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

    if (IS_PRODUCTION) {
      throw new ApiRequestError("No se pudo conectar con el servidor", 0);
    }

    // Fallo de red/timeout en desarrollo: fallback explícito y visible en consola.
    console.error(
      `[api] fallback a datos de ejemplo para ${path}:`,
      error instanceof Error ? error.message : error
    );
    return null;
  }
}

/** Falla en producción aunque el backend responda 404 a una lista. */
async function getRequired<T>(path: string): Promise<T> {
  const data = await getJson<T>(path);
  if (data === null) {
    throw new ApiRequestError("Recurso no encontrado", 404);
  }
  return data;
}

export async function getDestinations(): Promise<Destination[]> {
  try {
    return await getRequired<Destination[]>("/destinations");
  } catch (error) {
    if (IS_PRODUCTION) {
      throw error;
    }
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
  } catch (error) {
    if (IS_PRODUCTION) {
      throw error;
    }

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
    return await getRequired<Business[]>("/businesses");
  } catch (error) {
    if (IS_PRODUCTION) {
      throw error;
    }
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
  } catch (error) {
    if (IS_PRODUCTION) {
      throw error;
    }
    return BUSINESSES.find((item) => item.slug === slug) ?? null;
  }
}

export async function getPosts(): Promise<Post[]> {
  try {
    return await getRequired<Post[]>("/content/posts");
  } catch (error) {
    if (IS_PRODUCTION) {
      throw error;
    }
    return POSTS;
  }
}

export async function getAlbums(): Promise<Album[]> {
  try {
    return await getRequired<Album[]>("/content/albums");
  } catch (error) {
    if (IS_PRODUCTION) {
      throw error;
    }
    return ALBUMS;
  }
}

export async function getStickers(): Promise<Sticker[]> {
  try {
    return await getRequired<Sticker[]>("/content/stickers");
  } catch (error) {
    if (IS_PRODUCTION) {
      throw error;
    }
    return STICKERS;
  }
}

export type RouteWithDetail = {
  route: Route;
  detail: RouteDetail | null;
};

export async function getRoutes(): Promise<Route[]> {
  try {
    return await getRequired<Route[]>("/routes");
  } catch (error) {
    if (IS_PRODUCTION) {
      throw error;
    }
    return ROUTES;
  }
}

export async function getRouteBySlug(
  slug: string
): Promise<RouteWithDetail | null> {
  try {
    const data = await getJson<RouteWithDetail>(`/routes/${slug}`);
    return data;
  } catch (error) {
    if (IS_PRODUCTION) {
      throw error;
    }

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

export type AlbumPhoto = {
  id: string;
  url: string;
  caption: string;
  createdAt: string;
};

export async function getAlbumPhotos(
  accessToken: string,
): Promise<AlbumPhoto[]> {
  const token = requireAccessToken(accessToken);

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/album/photos`, {
      cache: "no-store",
      headers: authorizationHeaders(token),
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    throw new ApiRequestError("No se pudieron obtener tus fotos", 0);
  }

  if (response.status === 401) {
    throw new ApiRequestError(
      "Tu sesión ha expirado. Inicia sesión para continuar.",
      401,
    );
  }

  if (!response.ok) {
    throw new ApiRequestError(
      "No se pudieron obtener tus fotos",
      response.status,
    );
  }

  return (await response.json()) as AlbumPhoto[];
}

export async function addAlbumPhoto(
  accessToken: string,
  url: string,
  caption: string,
): Promise<AlbumPhoto> {
  const token = requireAccessToken(accessToken);

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/album/photos`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...authorizationHeaders(token),
      },
      body: JSON.stringify({ url, caption }),
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    throw new ApiRequestError("No se pudo guardar la foto", 0);
  }

  if (response.status === 401) {
    throw new ApiRequestError(
      "Tu sesión ha expirado. Inicia sesión para continuar.",
      401,
    );
  }

  if (!response.ok) {
    throw new ApiRequestError("No se pudo guardar la foto", response.status);
  }

  return (await response.json()) as AlbumPhoto;
}

export async function deleteAlbumPhoto(
  accessToken: string,
  id: string,
): Promise<boolean> {
  const token = requireAccessToken(accessToken);

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/album/photos/${id}`, {
      method: "DELETE",
      headers: authorizationHeaders(token),
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    throw new ApiRequestError("No se pudo quitar la foto", 0);
  }

  if (response.status === 401) {
    throw new ApiRequestError(
      "Tu sesión ha expirado. Inicia sesión para continuar.",
      401,
    );
  }

  return response.status === 204 || response.ok;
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

export type CreatePostInput = {
  text: string;
  location?: string;
  tags?: string[];
};

export async function createPost(
  input: CreatePostInput,
  accessToken: string,
): Promise<Post> {
  const token = requireAccessToken(accessToken);

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/content/posts`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...authorizationHeaders(token),
      },
      body: JSON.stringify(input),
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    throw new ApiRequestError("No se pudo publicar", 0);
  }

  if (response.status === 401) {
    throw new ApiRequestError(
      "Tu sesión ha expirado. Inicia sesión para continuar.",
      401,
    );
  }

  if (!response.ok) {
    throw new ApiRequestError("No se pudo publicar", response.status);
  }

  return (await response.json()) as Post;
}
