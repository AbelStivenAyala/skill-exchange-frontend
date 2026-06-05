# Skills Exchange Frontend

Aplicación web frontend que consume la API REST de Skills Exchange, construida con Next.js, React y Tailwind CSS.

## Requisitos previos

- Node.js 18 o superior
- npm

## Instalación y ejecución

```bash
# 1. Clonar el repositorio
git clone https://github.com/TU_USUARIO/skill-exchange-frontend.git

# 2. Entrar a la carpeta
cd skill-exchange-frontend

# 3. Instalar dependencias
npm install

# 4. Crear el archivo de variables de entorno
echo "NEXT_PUBLIC_API_BASE_URL=https://apiskills.danidev.co/api" > .env.local

# 5. Iniciar el servidor de desarrollo
npm run dev
```

Abre http://localhost:3000 en el navegador.

## Credenciales de acceso

Usa las mismas credenciales del campus (email y contraseña de la UFPS).

## Páginas implementadas

- `/` — Landing page
- `/login` — Autenticación JWT
- `/dashboard` — Bienvenida con datos del usuario
- `/dashboard/skills` — Catálogo de habilidades con filtros, búsqueda y paginación
- `/dashboard/skills/[id]` — Detalle de una habilidad
- `/dashboard/users` — Directorio de usuarios con paginación
- `/dashboard/metas` — Metas de aprendizaje con barra de progreso

## Decisiones de arquitectura

**Consumo centralizado del API:** Toda la lógica de comunicación está en `src/lib/api.js`. Se usa un interceptor de Axios que inyecta automáticamente el token JWT en cada petición.

**Servicios separados:** La lógica de cada recurso está separada en `skillService.js`, `userService.js` y `authService.js` para evitar duplicación de código.

**Componentes reutilizables:** El componente `Pagination` se usa en Skills, Usuarios y Metas. Los estados de `LoadingState`, `ErrorMessage` y `EmptyState` se reutilizan en todas las páginas.

**Protección de rutas:** El layout del dashboard verifica el token JWT en localStorage antes de renderizar cualquier página protegida.

**Mobile-first:** La navegación incluye un menú hamburguesa que se activa en pantallas pequeñas.

## Estructura del proyecto
src/
├── app/
│   ├── (auth)/login/page.jsx
│   ├── (dashboard)/dashboard/
│   │   ├── layout.jsx
│   │   ├── page.jsx
│   │   ├── skills/page.jsx
│   │   ├── skills/[id]/page.jsx
│   │   ├── users/page.jsx
│   │   └── metas/page.jsx
│   └── page.jsx
├── components/
│   ├── ui/
│   │   ├── Pagination.jsx
│   │   ├── LoadingState.jsx
│   │   ├── ErrorMessage.jsx
│   │   └── EmptyState.jsx
│   └── skills/
│       ├── SkillCard.jsx
│       ├── CategoryFilter.jsx
│       └── OrderSelector.jsx
└── lib/
├── api.js
├── authService.js
├── skillService.js
└── userService.js

## API

Backend desplegado en: https://apiskills.danidev.co/api/

Documentación Swagger: https://apiskills.danidev.co/api/docs/