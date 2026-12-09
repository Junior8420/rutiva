import {
  ALBUMS,
  BUSINESSES,
  DESTINOS,
  DESTINATION_DETAIL,
  POSTS,
  STICKERS,
  type Album,
  type Business,
  type Destination,
  type DestinationDetail,
  type Post,
  type Sticker,
} from "./rutivaData";

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:4000/api"
).replace(/\/$/, "");

export class ApiRequestError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "ApiRequestError";
    this.status = status;
  }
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
