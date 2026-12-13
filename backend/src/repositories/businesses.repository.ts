import { BUSINESSES, type Business } from "../data/rutivaData.js";
import { getPool, hasDatabase } from "../lib/db.js";

type BusinessRow = {
  slug: string;
  name: string;
  type: string;
  category: string;
  image: string;
  alt: string;
  rating: string | number | null;
  reviews: number | null;
  price: string | null;
  address: string;
  hours: string | null;
  description: string;
  tags: string[] | null;
  services: string[] | null;
  lat: string | number | null;
  lng: string | number | null;
  whatsapp: string | null;
  };

function mapBusiness(row: BusinessRow): Business {
  const mapped = {
    slug: row.slug,
    name: row.name,
    type: row.type,
    category: row.category as Business["category"],
    image: row.image,
    alt: row.alt,
    rating: row.rating === null ? null : Number(row.rating),
    reviews: row.reviews ?? null,
    price: row.price === null ? null : row.price,
    address: row.address,
    hours: row.hours === null ? null : row.hours,
    description: row.description,
    tags: row.tags ?? [],
    services: row.services ?? [],
    lat: row.lat === null ? null : Number(row.lat),
    lng: row.lng === null ? null : Number(row.lng),
    whatsapp: row.whatsapp ?? null,
  };

  // El schema real permite null en rating/reviews/price/hours; la interfaz
  // pública mantiene su tipo original, así que la normalización se cierra aquí.
  return mapped as Business;
}

export const businessesRepository = {
  async list(): Promise<Business[]> {
    if (!hasDatabase()) {
      return BUSINESSES;
    }

    const pool = getPool();
    const result = await pool.query<BusinessRow>(
      "select * from businesses order by rating desc nulls last"
    );

    return result.rows.map(mapBusiness);
  },

  async getBySlug(slug: string): Promise<Business | null> {
    if (!hasDatabase()) {
      return BUSINESSES.find((item) => item.slug === slug) ?? null;
    }

    const pool = getPool();
    const result = await pool.query<BusinessRow>(
      "select * from businesses where slug = $1 limit 1",
      [slug]
    );
    const row = result.rows[0];

    return row ? mapBusiness(row) : null;
  },
};
