export type TransportMode =
  | "moto"
  | "auto"
  | "caminata"
  | "turismo"
  | "publico";

export type VerificationStatus = "verificado" | "usuario" | "estimado";

export type DiscoveryStatus = "pendiente" | "publicado" | "observado" | "rechazado";

export type UserRole =
  | "visitante"
  | "usuario"
  | "explorador"
  | "negocio"
  | "moderador"
  | "administrador";

export interface Destination {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  department: string;
  province: string;
  district: string;
  transportModes: TransportMode[];
  verificationStatus: VerificationStatus;
}

export interface RouteStop {
  id: string;
  destinationId: string;
  order: number;
  notes?: string;
}

export interface Itinerary {
  id: string;
  name: string;
  transportMode: TransportMode;
  stops: RouteStop[];
}

export interface Discovery {
  id: string;
  authorId: string;
  title: string;
  description: string;
  locationReference?: string;
  photoUrls: string[];
  status: DiscoveryStatus;
  createdAt: string;
}