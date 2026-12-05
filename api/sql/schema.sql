CREATE TABLE IF NOT EXISTS productos (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  descripcion TEXT NOT NULL DEFAULT '',
  categoria VARCHAR(60) NOT NULL,
  feriante VARCHAR(100) NOT NULL,
  precio NUMERIC(10, 2) NOT NULL CHECK (precio > 0),
  stock INTEGER NOT NULL CHECK (stock >= 0),
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS pedidos (
  id SERIAL PRIMARY KEY,
  cliente_nombre VARCHAR(120) NOT NULL,
  total NUMERIC(10, 2) NOT NULL CHECK (total >= 0),
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS pedido_items (
  id SERIAL PRIMARY KEY,
  pedido_id INTEGER NOT NULL REFERENCES pedidos(id) ON DELETE CASCADE,
  producto_id INTEGER NOT NULL REFERENCES productos(id),
  cantidad INTEGER NOT NULL CHECK (cantidad > 0),
  precio_unitario NUMERIC(10, 2) NOT NULL CHECK (precio_unitario > 0)
);

INSERT INTO productos (nombre, descripcion, categoria, feriante, precio, stock)
VALUES
  ('Quinua Real Orgánica 1kg', 'Cosecha agroecológica de altura', 'Granos y Cereales', 'Cooperativa Quebrada', 4500.00, 30),
  ('Aguayo Tejido a Mano', 'Tejido tradicional en telar con tintes naturales', 'Textiles', 'Artesanas de la Puna', 18500.00, 10),
  ('Dulce de Cayote Artesanal', 'Frasco de 450g elaborado en paila', 'Regionales', 'Sabores del Norte', 5200.00, 25),
  ('Vasija de Cerámica Roja', 'Pieza horneada con engobe mineral', 'Cerámica', 'Taller Humahuaca', 12000.00, 8);