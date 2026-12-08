import {
  DESTINATION_DETAIL,
  DESTINOS,
  getDestination,
  type Destination,
  type DestinationDetail,
} from "../data/rutivaData.js";

export type DestinationFilters = {
  category?: string;
  query?: string;
};

export type DestinationWithDetail = {
  destination: Destination;
  detail: DestinationDetail | null;
};

export const destinationsRepository = {
  async list(filters: DestinationFilters = {}): Promise<Destination[]> {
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
  },

  async getBySlug(slug: string): Promise<DestinationWithDetail | null> {
    const destination = getDestination(slug);
    if (!destination) {
      return null;
    }

    return {
      destination,
      detail: DESTINATION_DETAIL[destination.slug] ?? null,
    };
  },
};
