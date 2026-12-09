import { BUSINESSES, type Business } from "../data/rutivaData.js";
import { getPool, hasDatabase } from "../lib/db.js";

type BusinessRow = {
  slug: string;
  name: string;
  type: string;
  category: string;
  image: string;
  alt: string;
  rating: string | number;
  reviews: number;
  price: string;
  address: string;
  hours: string;
  description: string;
  tags: string[] | null;
  services: string[] | null;
};

function mapBusiness(row: BusinessRow): Business {
  return {
    slug: row.slug,
    name: row.name,
    type: row.type,
    category: row.category as Business["category"],
    image: row.image,
    alt: row.alt,
    rating: Number(row.rating),
    reviews: row.reviews,
    price: row.price,
    address: row.address,
    hours: row.hours,
    description: row.description,
    tags: row.tags ?? [],
    services: row.services ?? [],
  };
}

export const businessesRepository = {
  async list(): Promise<Business[]> {
    if (!hasDatabase()) {
      return BUSINESSES;
    }

    const pool = getPool();
    const result = await pool.query<BusinessRow>(
      "select * from businesses order by rating desc"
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
