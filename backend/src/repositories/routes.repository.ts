import { ROUTE_DETAIL, ROUTES, type Route, type RouteDetail } from "../data/routes.js";

export type RouteWithDetail = {
  route: Route;
  detail: RouteDetail | null;
};

export const routesRepository = {
  list(): Route[] {
    return ROUTES;
  },

  getBySlug(slug: string): RouteWithDetail | null {
    const route = ROUTES.find((item) => item.slug === slug);

    if (!route) {
      return null;
    }

    return {
      route,
      detail: ROUTE_DETAIL[slug] ?? null,
    };
  },
};
