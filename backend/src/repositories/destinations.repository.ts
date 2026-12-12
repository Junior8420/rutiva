import {
  DESTINATION_DETAIL,
  DESTINOS,
  getDestination,
  type Destination,
  type DestinationDetail,
} from "../data/rutivaData.js";
import { getPool, hasDatabase } from "../lib/db.js";

export type DestinationFilters = {
  category?: string;
  query?: string;
};

export type DestinationWithDetail = {
  destination: Destination;
  detail: DestinationDetail | null;
};

type DestinationRow = {
  slug: string;
  name: string;
  category: string;
  subtitle: string;
  location: string;
  image: string;
  alt: string;
  rating: string | number | null;
  reviews: number | null;
  duration: string;
  price: string | null;
  description: string;
  tags: string[] | null;
  featured: boolean | null;
  lat: string | number | null;
  lng: string | number | null;
};

type DestinationDetailRow = {
  destination_slug: string;
  stops: DestinationDetail["stops"];
  gallery: string[] | null;
  reviews: DestinationDetail["reviews"];
};

function mapDestination(row: DestinationRow): Destination {
  const mapped = {
    slug: row.slug,
    name: row.name,
    category: row.category as Destination["category"],
    subtitle: row.subtitle,
    location: row.location,
    image: row.image,
    alt: row.alt,
    rating: row.rating === null ? null : Number(row.rating),
    reviews: row.reviews ?? null,
    duration: row.duration,
    price: row.price === null ? null : row.price,
    description: row.description,
    tags: row.tags ?? [],
    featured: row.featured ?? false,
    // Coordenadas reales para el mapa (null si el lugar no está geolocado).
    lat: row.lat === null ? null : Number(row.lat),
    lng: row.lng === null ? null : Number(row.lng),
  };

  // El schema real permite null en rating/reviews/price; la interfaz pública
  // mantiene su tipo original, así que la normalización se cierra aquí.
  return mapped as Destination;
}

function mapDestinationDetail(row: DestinationDetailRow): DestinationDetail {
  return {
    stops: row.stops ?? [],
    gallery: row.gallery ?? [],
    reviews: row.reviews ?? [],
  };
}

export const destinationsRepository = {
  async list(filters: DestinationFilters = {}): Promise<Destination[]> {
    if (!hasDatabase()) {
      let items = DESTINOS;

      if (filters.category) {
        items = items.filter((item) => item.category === filters.category);
      }

      if (filters.query && filters.query.trim().length > 0) {
        const needle = filters.query.trim().toLowerCase();
        items = items.filter((item) =>
          [item.name, item.subtitle, item.location, ...item.tags]
            .join(" ")
            .toLowerCase()
            .includes(needle)
        );
      }

      return items;
    }

    const pool = getPool();
    const conditions: string[] = [];
    const params: unknown[] = [];

    if (filters.category) {
      params.push(filters.category);
      conditions.push(`category = $${params.length}`);
    }

    if (filters.query && filters.query.trim().length > 0) {
      const needle = `%${filters.query.trim()}%`;
      params.push(needle);
      conditions.push(
        `(name ILIKE $${params.length} OR subtitle ILIKE $${params.length} OR location ILIKE $${params.length} OR array_to_string(tags, ' ') ILIKE $${params.length})`
      );
    }

    const where = conditions.length > 0 ? `where ${conditions.join(" and ")}` : "";
    const result = await pool.query<DestinationRow>(
      `select * from destinations ${where} order by featured desc, rating desc`,
      params
    );

    return result.rows.map(mapDestination);
  },

  async getBySlug(slug: string): Promise<DestinationWithDetail | null> {
    if (!hasDatabase()) {
      const destination = getDestination(slug);
      if (!destination) {
        return null;
      }

      return {
        destination,
        detail: DESTINATION_DETAIL[destination.slug] ?? null,
      };
    }

    const pool = getPool();
    const result = await pool.query<DestinationRow>(
      "select * from destinations where slug = $1 limit 1",
      [slug]
    );
    const row = result.rows[0];

    if (!row) {
      return null;
    }

    const detailResult = await pool.query<DestinationDetailRow>(
      "select * from destination_details where destination_slug = $1 limit 1",
      [slug]
    );
    const detailRow = detailResult.rows[0];

    return {
      destination: mapDestination(row),
      detail: detailRow ? mapDestinationDetail(detailRow) : null,
    };
  },
};
