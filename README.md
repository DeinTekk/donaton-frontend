# Donaton — Frontend SPA

**React + Vite · DSY1106 Desarrollo Fullstack III · DuocUC**

---

## Stack

| Capa | Tecnología |
|------|-----------|
| Framework | React 18 (SPA) |
| Build | Vite 5 |
| Ruteo | React Router v6 |
| HTTP | Axios 1.7 |
| Estilos | CSS Variables (sin dependencias externas) |

---

## Estructura

```
src/
├── api/
│   ├── axiosClient.js        # Cliente Axios — BFF único, withCredentials, interceptores
│   ├── endpoints.js          # Rutas relativas al BFF (nunca a microservicios directos)
│   └── services/             # Un archivo por dominio
│       ├── authService.js
│       ├── donacionesService.js
│       ├── necesidadesService.js
│       ├── logisticaService.js
│       ├── usuariosService.js
│       └── matchingService.js
├── auth/
│   ├── AuthContext.jsx        # Access Token en memoria (useRef), rol decodificado
│   ├── useAuth.js
│   └── ProtectedRoute.jsx     # Guardia de ruta por rol(es)
├── portals/
│   ├── donante/               # DONANTE + ANONIMO
│   │   ├── DonantePage.jsx    # Layout con sidebar
│   │   └── pages/             # Dashboard, MisDonaciones, NecesidadesPublicas, NuevaDonacion, Perfil
│   └── admin/                 # ADMIN + ORGANIZACION
│       ├── AdminPage.jsx      # Layout con sidebar
│       └── pages/             # Dashboard, NecesidadesAdmin, GestionLogistica, MatchingPanel, Organizaciones
├── shared/
│   ├── components/            # LoadingSpinner, DegradedBanner, ErrorBox, EmptyState, Modal, StatusBadge, Topbar
│   └── hooks/
│       └── useApi.js          # Hook genérico para llamadas al BFF con manejo de degraded responses
├── pages/
│   ├── Login.jsx
│   └── NotAuthorized.jsx
└── router/
    └── AppRouter.jsx          # Ruteo principal con guardias RBAC
```

---

## Instalación

```bash
npm install
cp .env.example .env
# Edita VITE_BFF_URL con la URL del Nginx API Gateway
npm run dev
```

---

## Decisiones de diseño

### Seguridad
- **Access Token en memoria** (`useRef`): nunca en `localStorage` ni `sessionStorage`. Invisible a XSS.
- **Refresh Token como cookie `HttpOnly`**: el navegador lo envía automáticamente gracias a `withCredentials: true`. JavaScript nunca lo lee.
- **Revocación**: si el Gateway devuelve 401, se ejecuta un refresh silencioso. Si falla, `clearSession()` limpia el estado y redirige a `/login`.
- **Cola de reintentos**: si hay N peticiones en vuelo cuando expira el token, solo se hace un único refresh (`failQueue`).

### Patrón BFF
- `VITE_BFF_URL` es el único punto de entrada. El frontend no conoce puertos ni dominios internos.
- `endpoints.js` es la fuente única de rutas. Cambiar una ruta del BFF → un solo lugar.

### Resiliencia (Circuit Breaker)
- El interceptor de response detecta `_degraded: true` en respuestas HTTP 200 y propaga `_meta.degraded`.
- El hook `useApi` expone el flag `degraded` a los componentes.
- `DegradedBanner` muestra una advertencia no intrusiva cuando los datos vienen de la caché Redis.
- Los errores 503 propagan `_degraded: true` para que la UI no crashee.

### RBAC
| Rol | Acceso |
|-----|--------|
| `ADMIN` | Portal Admin completo (incluye gestión de usuarios) |
| `ORGANIZACION` | Portal Admin (sin eliminar usuarios) |
| `DONANTE` | Portal Donante completo |
| `ANONIMO` | Portal Donante (sin crear cuenta) |

---

## Variables de entorno

```env
VITE_BFF_URL=https://api.donaton.cl
```
