# LOMEI API

Backend del proyecto **LOMEI** (Forma & Espacio) — API REST para gestión de productos, órdenes e inventario.

## Tech Stack

- [Node.js](https://nodejs.org/) 18+
- [Express](https://expressjs.com/) 5
- [PostgreSQL](https://www.postgresql.org/) / [Supabase](https://supabase.com/)

## Requisitos

- Node.js 18+
- npm 9+
- PostgreSQL (o cuenta en Supabase)

## Inicio rápido

```bash
# Clonar el repositorio
git clone <url-del-repo>
cd LOMEI_API

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Edita .env con tus claves

# Iniciar servidor de desarrollo
npm run dev
```

El servidor correrá en [http://localhost:3001](http://localhost:3001).

## Estructura del proyecto

```
LOMEI_API/
├── src/
│   ├── index.js              ← Entrada principal del servidor
│   ├── routes/
│   │   ├── productos.js      ← CRUD de productos
│   │   ├── ordenes.js        ← Gestión de órdenes / tickets
│   │   ├── inventario.js     ← Control de inventario
│   │   └── auth.js           ← Autenticación
│   ├── controllers/          ← Lógica de negocio
│   ├── models/               ← Modelos de base de datos
│   └── middlewares/          ← Autenticación, validación
├── .env.example              ← Plantilla de variables de entorno
├── .gitignore
├── package.json
└── README.md
```

## Rutas de la API

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/api/health` | Health check |
| `GET` | `/api/productos` | Listar productos |
| `GET` | `/api/productos/:id` | Obtener producto por ID |
| `POST` | `/api/productos` | Crear producto |
| `PUT` | `/api/productos/:id` | Actualizar producto |
| `DELETE` | `/api/productos/:id` | Eliminar producto |
| `GET` | `/api/ordenes` | Listar órdenes |
| `GET` | `/api/ordenes/:id` | Obtener orden por ID |
| `POST` | `/api/ordenes` | Crear orden |
| `PUT` | `/api/ordenes/:id` | Actualizar orden |
| `GET` | `/api/inventario` | Estado del inventario |
| `PUT` | `/api/inventario/:productoId` | Actualizar inventario |
| `POST` | `/api/auth/login` | Iniciar sesión |
| `POST` | `/api/auth/register` | Registrar usuario |

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo con nodemon (localhost:3001) |
| `npm start` | Servidor de producción |

## Variables de entorno

Copia `.env.example` a `.env` y completa los valores:

| Variable | Descripción |
|---|---|
| `PORT` | Puerto del servidor (default: `3001`) |
| `DATABASE_URL` | URL de conexión a PostgreSQL |
| `SUPABASE_URL` | URL del proyecto en Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role key de Supabase |
| `STRIPE_SECRET_KEY` | Clave secreta de Stripe |
| `STRIPE_WEBHOOK_SECRET` | Secret para webhooks de Stripe |
| `CLOUDINARY_CLOUD_NAME` | Nombre del cloud en Cloudinary |
| `CLOUDINARY_API_KEY` | API key de Cloudinary |
| `CLOUDINARY_API_SECRET` | API secret de Cloudinary |
| `JWT_SECRET` | Secret para firmar tokens JWT |

## Deploy

El backend se despliega en [Railway](https://railway.app/) o [Render](https://render.com/). Ambos soportan despliegue automático desde GitHub.
