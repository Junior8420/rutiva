import { BUSINESSES, type Business } from "../data/rutivaData.js";

export const businessesRepository = {
  async list(): Promise<Business[]> {
    return BUSINESSES;
  },

  async getBySlug(slug: string): Promise<Business | null> {
    return BUSINESSES.find((item) => item.slug === slug) ?? null;
  },
};
