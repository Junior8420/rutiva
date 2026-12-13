create extension if not exists "uuid-ossp";

create table if not exists destinations (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  name text not null,
  category text not null,
  subtitle text not null,
  location text not null,
  image text not null,
  alt text not null,
  rating numeric,
  reviews int,
  duration text not null,
  price text,
  description text not null,
  tags text[] not null default '{}',
  featured boolean not null default false,
  lat numeric,
  lng numeric,
  created_at timestamptz not null default now()
);

create table if not exists destination_details (
  destination_slug text primary key references destinations(slug) on delete cascade,
  stops jsonb not null default '[]',
  gallery text[] not null default '{}',
  reviews jsonb not null default '[]'
);

-- Reseñas reales escritas por usuarios autenticados (una por usuario y lugar).
create table if not exists destination_reviews (
  id uuid primary key default uuid_generate_v4(),
  user_id text not null,
  destination_slug text not null references destinations(slug) on delete cascade,
  author_name text not null,
  rating int not null check (rating between 1 and 5),
  body text not null,
  created_at timestamptz not null default now(),
  unique (user_id, destination_slug)
);
create index if not exists destination_reviews_slug_idx on destination_reviews(destination_slug);

-- Contacto por WhatsApp de las empresas (vacío hasta que el negocio lo comparta).
alter table businesses add column if not exists whatsapp text;

create table if not exists businesses (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  name text not null,
  type text not null,
  category text not null,
  image text not null,
  alt text not null,
  rating numeric,
  reviews int,
  price text,
  address text not null,
  hours text,
  description text not null,
  tags text[] not null default '{}',
  services text[] not null default '{}',
  created_at timestamptz not null default now()
);

create table if not exists business_leads (
  id uuid primary key default uuid_generate_v4(),
  business_name text not null,
  category text not null,
  contact_email text not null,
  whatsapp text,
  description text,
  status text not null default 'nuevo',
  created_at timestamptz not null default now()
);

create index if not exists business_leads_created_at_idx on business_leads(created_at desc);

create table if not exists content_posts (
  id text primary key,
  user_id text,
  author text not null,
  handle text not null,
  avatar_tone int not null default 0,
  image text,
  image_alt text,
  body text not null,
  location text,
  time text not null,
  likes int not null default 0,
  comments int not null default 0,
  shares int not null default 0,
  tags text[] not null default '{}',
  kind text not null,
  pinned boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists content_albums (
  id text primary key,
  title text not null,
  trip text not null,
  date text not null,
  cover text not null,
  photos text[] not null default '{}',
  created_at timestamptz not null default now()
);

create table if not exists content_stickers (
  id text primary key,
  name text not null,
  description text not null,
  icon text not null,
  unlocked boolean not null default false,
  category text not null,
  created_at timestamptz not null default now()
);

-- Migración idempotente para bases ya creadas antes de tener autores.
alter table content_posts add column if not exists user_id text;
create index if not exists content_posts_user_id_idx on content_posts(user_id);

-- Fotos propias del usuario en "Mi Álbum" (privadas por defecto).
create table if not exists user_album_photos (
  id uuid primary key default uuid_generate_v4(),
  user_id text not null,
  url text not null,
  caption text not null default '',
  created_at timestamptz not null default now()
);
create index if not exists user_album_photos_user_id_idx on user_album_photos(user_id);

create table if not exists favorites (
  id uuid primary key default uuid_generate_v4(),
  user_id text not null,
  type text not null,
  title text not null,
  detail text not null,
  location text not null,
  image text not null,
  alt text not null,
  meta text not null,
  rating numeric,
  reviews int,
  added_at bigint not null,
  href text not null,
  created_at timestamptz not null default now()
);

create index if not exists favorites_user_id_idx on favorites(user_id);
drop index if exists favorites_user_title_key;
create unique index if not exists favorites_user_type_title_key on favorites(user_id, type, title);
