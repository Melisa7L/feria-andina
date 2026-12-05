# \# Feria Andina

# 

# Aplicación full-stack para la gestión y compra de productos regionales y artesanales de la Feria Andina.

# 

# \## Tecnologías

# \- \*\*Frontend (`web/`):\*\* React 19, TypeScript estricto, Vite, Vitest

# \- \*\*Backend (`api/`):\*\* Node.js, Express, TypeScript estricto, PostgreSQL, Vitest + Supertest

# 

# \## Requisitos previos

# \- Node.js 20+

# \- PostgreSQL 14+

# 

# \## Configuración y ejecución

# 

# \### 1. Base de datos (PostgreSQL)

# 1\. Crear la base de datos `feria\_andina`.

# 2\. Ejecutar el script `api/sql/schema.sql` para crear las tablas y cargar los productos iniciales.

# 

# \### 2. Backend (`api/`)

# ```bash

# cd api

# cp .env.example .env   # Configurar DATABASE\_URL y PORT

# npm install

# npm test

# npm run dev

## Vista previa de la aplicación

### Catálogo regional conectado a PostgreSQL
![Feria Andina - Vista principal](docs/Vista%20principal%201.png)

![Feria Andina - Listado completo de productos](docs/Vista%20principal%202.png)

### Carrito interactivo y cálculo de totales
![Feria Andina - Carrito con productos](docs/Vista%20principal%203%20con%20productos.png)