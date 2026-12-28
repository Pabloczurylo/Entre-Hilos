# 🧶 EntreHilos — Sistema de Gestión para Amigurumis y Tejidos Artesanales

> Plataforma web full-stack diseñada para centralizar el flujo de trabajo completo de un emprendimiento de amigurumis: acceso privado con Google, pedidos por encargo, cotizador inteligente, lista de precios exportable, finanzas, punto de venta para ferias, contador de vueltas y una mascota SVG interactiva (**Hilito**) con vestidor y minijuegos.

---

## ✨ ¿Qué es EntreHilos?

**EntreHilos** es una SPA (Single Page Application) full-stack construida a medida para resolver la gestión diaria de un taller real de tejidos artesanales y amigurumis. Reemplaza planillas dispersas y anotaciones manuales por una experiencia cálida, minimalista (*Soft Pastel Craft*), segura y responsive que acompaña tanto el trabajo diario en el taller como las ventas presenciales en ferias.

---

## 🗂️ Módulos y Funcionalidades

| Módulo | Descripción |
|---|---|
| 🔐 **Login Privado con Google** | Acceso en un clic mediante **Google Identity Services (OAuth 2.0)**, verificación criptográfica en servidor con lista blanca de correos autorizados (`ALLOWED_EMAILS`), sesiones **JWT de 30 días** y protección de todos los endpoints de la API. |
| 📊 **Dashboard & Resumen** | Métricas del mes (ingresos por método de pago, egresos, ganancia neta, saldos pendientes), lista de próximas entregas y actividad reciente. |
| 📦 **Tablero de Pedidos (Kanban)** | Seguimiento visual en 4 estados (`PENDIENTE → TEJIENDO → TERMINADO → ENTREGADO`), edición y eliminación de pedidos, detalle de personalización por ítem, directorio de clientes y control automático de señas y saldos. |
| 🧮 **Cotizador Inteligente** | Calcula el precio sugerido según `Costo materiales + (Horas estimadas × Valor hora)`, permite editar productos de catálogo/stock y vincular o convertir el presupuesto directamente en un pedido. |
| 🏷️ **Lista de Precios** | Tarifario por categorías con rangos mínimo/máximo editables, restablecimiento a valores por defecto y exportación lista para compartir con clientes. |
| 💸 **Ventas Rápidas (POS Feria)** | Registro de ventas de stock en un clic pensado para ferias físicas; impacta directo en finanzas sin pasar por el flujo de encargos. |
| 💰 **Finanzas** | Control de ingresos (señas, saldos y ventas rápidas) tipificados obligatoriamente como `EFECTIVO` o `TRANSFERENCIA`, registro de egresos operativos/insumos y gráficos mensuales con Recharts. |
| 🔢 **Contador de Vueltas** | Herramienta integrada con persistencia en `LocalStorage` para llevar rondas y puntos sin salir del sistema. |
| 💌 **Bienvenida y Frases Diarias** | Saludo dinámico según el horario, modal suave al iniciar sesión y banner en el Dashboard con rotación sin repeticiones recientes. |
| 🐑 **Mi Hilito (Avatar SVG Interactivo)** | Vestidor tipo juego con motor SVG modular (`512×512`) de 10 capas combinables (paletas de lana, orejas intercambiables, expresiones, lentes, sombreros, ropa, herramientas, efectos y **edición navideña**), armario de looks guardados, exportación a **PNG (1024×1024)** y **SVG**, sincronización en PostgreSQL y **compañero flotante global** (desktop y mobile). |
| 🎮 **Jueguitos con Hilito** | 4 minijuegos relajantes con reacciones en vivo de Hilito y récords persistentes: **Ta-Te-Ti** (modos Relajado y Desafío con Minimax), **Memotest de Taller**, **Simón de Ovillos** (con tonos suaves vía Web Audio API) y **Duelo Crochet** (Piedra, Papel o Tijera al mejor de 3). |

---

## 🎨 Sistema de Diseño (Soft Pastel Craft)

Interfaz limpia, accesible y responsive diseñada con la paleta artesanal de la marca y tipografía **Plus Jakarta Sans**:

| Rol | Color | Hex |
|---|---|---|
| Fondo principal (*Mist*) | ⬜ | `#f4f3f1` |
| Superficies / Acentos suaves (*Peony*) | 🌸 | `#f2d1d4` |
| Acción principal (*Mauve*) | 🌷 | `#d8959b` |
| Estados positivos (*Sage*) | 🌿 | `#829672` |
| Texto principal y navegación (*Evergreen*) | 🌲 | `#344c3d` |

---

## 🛠️ Stack Tecnológico

### Frontend (`/client`)
- **React 19** + **TypeScript**
- **Vite 8** como bundler
- **Tailwind CSS 3** para estilos y animaciones
- **TanStack Query v5** para data-fetching, caché y estado del servidor
- **React Router v7** para enrutamiento SPA y rutas protegidas
- **Google Identity Services** para inicio de sesión con Gmail
- **Recharts** para visualización financiera
- **Lucide React** para iconografía
- **SVG modular nativo** (`512×512`), exportación Canvas/PNG y **Web Audio API** para los minijuegos

### Backend (`/server`)
- **Node.js** + **Express**
- **TypeScript** + **tsx** para desarrollo
- **Prisma ORM** con **PostgreSQL** (Neon.tech)
- **google-auth-library** + **JSON Web Tokens (`jsonwebtoken`)** para validación de Google ID Tokens y sesiones protegidas
- **Zod** para validación de esquemas y payloads
- **CORS** configurado para producción y entornos preview

### Infraestructura & Calidad
- **Monorepo** con npm workspaces (`client` y `server`)
- **Vercel** para despliegue continuo de frontend y backend (Serverless Functions)
- **Neon PostgreSQL** como base de datos serverless en la nube
- **Oxlint** + verificación estricta de TypeScript

---

## 📁 Estructura del Proyecto

```text
EntreHilos/
├── client/                         # Frontend React + Vite
│   └── src/
│       ├── features/               # Arquitectura orientada a módulos de dominio
│       │   ├── auth/               # Login con Google, AuthContext, rutas protegidas y gestión de sesión
│       │   ├── avatar/             # Motor SVG Hilito, vestidor, compañero flotante, export PNG/SVG y minijuegos
│       │   ├── counter/            # Contador de vueltas (LocalStorage)
│       │   ├── dashboard/          # Dashboard de métricas y entregas
│       │   ├── fast-sale/          # Punto de venta rápido para ferias
│       │   ├── finances/           # Ingresos, egresos y gráficos mensuales
│       │   ├── motivation/         # Frases diarias, modal de bienvenida y banner
│       │   ├── orders/             # Kanban de pedidos, creación, edición y detalle
│       │   ├── price-list/         # Lista de precios referenciales y exportación
│       │   └── quotes/             # Cotizador inteligente y catálogo
│       ├── shared/                 # Layout (Sidebar colapsable, Topbar), API client con Bearer y tipos comunes
│       └── lib/                    # Utilidades (cn, helpers)
│
├── server/                         # Backend Node.js + Express
│   ├── src/
│   │   ├── routes/                 # Endpoints REST (/auth, /orders, /quotes, /finances, /fast-sales, /catalog, /price-list, /avatar)
│   │   ├── controllers/            # Manejo HTTP y respuestas estandarizadas
│   │   ├── services/               # Reglas de negocio, auth Google/JWT y validaciones Zod
│   │   ├── middlewares/            # requireAuth (JWT), error handler global y validación
│   │   └── config/                 # Cliente Prisma y variables de entorno
│   ├── prisma/
│   │   ├── schema.prisma           # Modelo relacional (Orders, Customers, Quotes, Transactions, FastSales, PriceList, AppConfig)
│   │   └── migrations/             # Migraciones SQL
│   └── api/
│       └── index.ts                # Entrypoint serverless para Vercel
│
├── package.json                    # Scripts del monorepo (npm workspaces)
└── README.md
```

---

## 🏗️ Arquitectura y Decisiones Técnicas

### Backend — Arquitectura en Capas
```text
Request → Route → Middleware (requireAuth JWT) → Controller → Service (Zod + Negocio) → Prisma ORM → PostgreSQL
```
- **Routes:** Definen los endpoints REST bajo `/api` y delegan al controller.
- **Middlewares:** `requireAuth` valida el JWT (`Authorization: Bearer`) en todos los endpoints protegidos y propaga errores consistentes.
- **Controllers:** Gestionan `req`/`res`, códigos HTTP y propagación limpia de errores.
- **Services:** Encapsulan la lógica de negocio (verificación Google OAuth, cálculo de presupuestos, transiciones de estado, saldos de señas, persistencia de configuración en `AppConfig`).
- **Prisma ORM:** Acceso tipado a datos sobre PostgreSQL (Neon).

### Frontend — Arquitectura por Features
```text
src/features/<modulo>/
├── components/   # UI específica del dominio
├── context/      # Estado compartido cuando aplica (Auth, Avatar, Motivation)
├── games/        # Minijuegos interactivos integrados con Hilito
├── hooks/        # Custom hooks reutilizables
├── services/     # Comunicación tipada con la API REST
└── types/        # Contratos TypeScript del módulo
```

---

## 🔌 API REST Principal (`/api`)

| Prefijo | Acceso | Responsabilidad |
|---|---|---|
| `/api/auth` | Público / JWT | Inicio de sesión con Google (`POST /google`) y validación de sesión activa (`GET /me`). |
| `/api/orders` | Protegido | CRUD de pedidos, transición de estados Kanban, registro de señas y pagos de saldo. |
| `/api/quotes` | Protegido | Cálculo, guardado y conversión de presupuestos a pedidos. |
| `/api/catalog` | Protegido | Categorías y productos base con precios de referencia. |
| `/api/price-list` | Protegido | Gestión de lista de precios referenciales y restablecimiento por defecto. |
| `/api/fast-sales` | Protegido | Registro de ventas rápidas de feria vinculadas a transacciones. |
| `/api/finances` | Protegido | Dashboard mensual, ingresos, egresos y balance neto. |
| `/api/avatar` | Protegido | Lectura y guardado validado del estado del avatar **Hilito**, perfil y armario (`AppConfig`). |
| `/api/health` | Público | Health check del servicio. |

---

## 🧾 Reglas de Negocio y Seguridad Clave

- **Acceso privado por lista blanca:** El ingreso se valida en el servidor verificando criptográficamente el Google ID Token contra `ALLOWED_EMAILS`, emitiendo un JWT de sesión y bloqueando cualquier cuenta no autorizada.
- **Precio opcional al crear un pedido:** Un encargo puede iniciarse y luego recibir su valor definitivo desde el Cotizador.
- **Control automático de señas y saldos:** Cada seña o pago parcial recalcula el saldo pendiente y registra el movimiento financiero correspondiente.
- **Trazabilidad por método de pago:** Todo ingreso se tipifica obligatoriamente como `EFECTIVO` o `TRANSFERENCIA`.
- **Ventas rápidas desacopladas del Kanban:** Las ventas de stock en ferias impactan directamente en finanzas sin crear órdenes de producción.
- **Gestión simplificada de insumos:** Las compras de lanas, vellón y packaging se registran como egresos financieros en lugar de inventario físico por ovillo.
- **Persistencia híbrida para personalización:** El avatar **Hilito** se carga al instante desde `localStorage` y sincroniza automáticamente con PostgreSQL para mantenerse consistente entre dispositivos.

---

## 🔐 Variables de Entorno

Revisar [client/.env.example](client/.env.example) y [server/.env.example](server/.env.example) para la configuración local y de Vercel:

- **Frontend (`/client`):** `VITE_API_URL`, `VITE_GOOGLE_CLIENT_ID`
- **Backend (`/server`):** `DATABASE_URL`, `CLIENT_URL`, `GOOGLE_CLIENT_ID`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `ALLOWED_EMAILS`

---

## 🚀 Comandos de Desarrollo

```bash
# Instalar dependencias del monorepo
npm install

# Levantar cliente y servidor en simultáneo
npm run dev:all

# Compilar frontend y backend
npm run build:client
npm run build:server
```

---

<p align="center">Desarrollado por <strong>Pablo Czurylo</strong> · Hecho con 🧶 y mucho café</p>
