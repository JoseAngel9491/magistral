create table empresas (
  id uuid primary key,
  nombre text,
  correo text,
  plan text,
  vence_en date
);

create table codigos (
  codigo text primary key,
  tipo text, -- MAGISTRAL o APP
  empresa text,
  vence_en timestamp,
  usado boolean default false
);

create table tickets (
  id text primary key,
  empresa text,
  mensaje text,
  estado text
);
