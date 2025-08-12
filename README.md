# Generador SEO de Títulos y Miniaturas — Savage Planet

Repositorio con un componente React que genera títulos SEO y preview de miniaturas.
Incluye un ejemplo de backend (Express) para obtener sugerencias de búsqueda desde YouTube.

## Estructura
- `frontend/` — app React (Vite)
  - `src/components/SeoTitleThumbnailGenerator.jsx` — componente principal (tu archivo)
  - `src/main.jsx` — arranque de la app
  - `index.html` — plantilla
- `backend/` — ejemplo Node/Express
  - `server.js` — endpoints de ejemplo (`/api/youtubeSuggest`, `/api/generateTitles`)
- `.gitignore`, `LICENSE`, `README.md`

## Instrucciones rápidas

### Frontend (Vite + React)
1. Ir a la carpeta `frontend`:
   ```bash
   cd frontend
   ```
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Ejecutar en modo desarrollo:
   ```bash
   npm run dev
   ```
> El `frontend` asume que tienes Tailwind configurado si quieres usar las clases Tailwind incluidas.
Puedes integrarlo en un proyecto existente o añadir Tailwind siguiendo la documentación oficial.

### Backend (Node/Express)
1. Ir a la carpeta `backend`:
   ```bash
   cd backend
   ```
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Ejecutar el servidor:
   ```bash
   node server.js
   ```
El backend incluye un endpoint `/api/youtubeSuggest?q=...` que usa la API pública de sugerencias de Google/YouTube.

## Licencia
MIT
