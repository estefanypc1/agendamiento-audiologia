# 🦻 Centro Audiológico Especializado — Agendamiento de Citas

Aplicación web de agendamiento de citas para un centro audiológico, construida con **Next.js 15 (App Router)**, **React 19**, **TypeScript** y **Tailwind CSS v4**.

El flujo completo (landing → datos del paciente → tipo de atención → fecha → hora → confirmación → éxito) funciona hoy con **datos mock** y deja preparada una **capa de servicios** lista para conectarse a la API real del centro.

> 💡 La **consulta de primera vez es GRATIS** y es la opción principal del flujo; el paciente también puede elegir otros servicios. El profesional **no lo elige el paciente**: lo asigna el centro (hoy lo simula el mock; mañana lo decidirá la API real).

---

## 🚀 Inicio rápido

Requisitos: **Node.js 20+** y npm.

```bash
# 1. Clonar el repositorio
git clone <url-del-repositorio>
cd <carpeta-del-proyecto>

# 2. Instalar dependencias
npm install

# 3. Ejecutar en desarrollo
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

Otros comandos:

```bash
npm run build   # Compilación de producción
npm run start   # Servir la compilación de producción
npm run lint    # Revisión de código con ESLint
```

---

## 🧭 Flujo de usuario

| Pantalla | Ruta | Descripción |
|---|---|---|
| 1. Landing | `/` | Logo, "primera consulta gratis", beneficios y botón "Agendar cita" |
| 2. Datos del paciente | `/agendar` (paso 1) | Nombre, documento, celular y correo con validaciones |
| 3. Tipo de atención | `/agendar` (paso 2) | Consulta de primera vez (GRATIS, destacada) + otros servicios |
| 4. Fecha | `/agendar` (paso 3) | Calendario visual, solo días con disponibilidad |
| 5. Hora | `/agendar` (paso 4) | Solo horarios disponibles |
| 6. Resumen | `/agendar` (paso 5) | Verificación de todos los datos y confirmación |
| 7. Éxito | `/agendar` (final) | Número de cita, profesional asignado, comprobante descargable |

Incluye: indicador de progreso "Paso X de 5", skeleton loaders, estados de error con reintento, validaciones amigables en español y navegación hacia atrás que conserva las selecciones.

---

## 📁 Estructura del proyecto

```
src/
├── app/                      # Rutas (App Router)
│   ├── layout.tsx            # Layout raíz (lang=es, metadata, estilos)
│   ├── page.tsx              # Pantalla 1: landing
│   ├── globals.css           # Tema Tailwind v4 + accesibilidad
│   └── agendar/
│       └── page.tsx          # Pantallas 2-7: wizard de agendamiento
│
├── components/
│   ├── ui/                   # Componentes base reutilizables
│   │   ├── Button.tsx        # Botón con variantes y estado de carga
│   │   ├── Input.tsx         # Campo con label, error y accesibilidad
│   │   ├── Skeleton.tsx      # Loaders de carga
│   │   └── ErrorState.tsx    # Error amigable con reintento
│   ├── shared/
│   │   └── Logo.tsx          # Logo oficial (texto naranja + barra vertical)
│   ├── landing/              # Secciones de la landing
│   │   └── Header.tsx · Hero.tsx · Benefits.tsx · HowItWorks.tsx · Footer.tsx
│   └── booking/              # Flujo de agendamiento
│       ├── BookingWizard.tsx # Orquestador de pasos
│       ├── StepIndicator.tsx # "Paso X de 5" + barra de progreso
│       ├── Calendar.tsx      # Calendario mensual accesible
│       └── steps/            # Un componente por paso del flujo
│
├── hooks/
│   ├── useBooking.ts         # Máquina de estados del wizard (useReducer)
│   └── useAsyncData.ts       # Patrón loading/error/data + reintento
│
├── services/                 # ⭐ CAPA DE INTEGRACIÓN CON LA API
│   ├── service-types.service.ts   # Tipos de atención
│   ├── doctors.service.ts         # Profesionales (para uso futuro)
│   ├── availability.service.ts    # Días y horarios disponibles
│   └── appointments.service.ts    # Creación de citas
│
├── mocks/                    # Datos simulados (se eliminarán con la API real)
│   ├── service-types.mock.ts
│   └── doctors.mock.ts
│
├── lib/
│   ├── api-client.ts         # ⭐ fetch tipado + configuración de la API
│   ├── validators.ts         # Validaciones del formulario
│   └── utils.ts              # Fechas, formatos, hash determinístico
│
└── types/
    └── index.ts              # Contrato de datos esperado de la API
```

---

## 🔌 Integración futura con la API real

**La aplicación NO está conectada a ninguna API.** Todo funciona con mocks que simulan latencia de red. Para conectar el backend:

### 1. Configurar la URL de la API

```bash
cp .env.example .env.local
# Editar .env.local:
NEXT_PUBLIC_API_URL=https://api.tu-nube.com
```

### 2. Reemplazar los mocks en `src/services/`

Cada servicio documenta en su JSDoc el endpoint sugerido y el código de reemplazo. Por ejemplo, en `service-types.service.ts`:

```ts
// Antes (mock):
await delay(MOCK_LATENCY_MS);
return SERVICE_TYPES_MOCK;

// Después (API real):
import { apiFetch } from "@/lib/api-client";
return apiFetch<ServiceType[]>("/service-types");
```

Endpoints esperados por la capa de servicios:

| Servicio | Método y endpoint sugerido |
|---|---|
| Tipos de atención | `GET /service-types` |
| Días disponibles | `GET /availability/days?serviceTypeId={id}&year={y}&month={m}` |
| Horarios | `GET /availability/slots?serviceTypeId={id}&date={yyyy-MM-dd}` |
| Crear cita | `POST /appointments` (body: `AppointmentRequest`) |
| Profesionales (futuro) | `GET /doctors` |

> **Importante:** la respuesta de `POST /appointments` debe incluir el **profesional asignado** por el centro y el **número de confirmación** (ver tipo `Appointment` en `src/types/index.ts`). Hoy el mock asigna un profesional de forma determinística.

### 3. Ajustar el contrato de datos

Si la API devuelve campos distintos, ajustar **solo** `src/types/index.ts` y los servicios. **Ningún componente de UI necesita cambios.**

### 4. Autenticación (si aplica)

Agregar el header en `src/lib/api-client.ts` (hay un `TODO` marcado).

---

## ☁️ Despliegue

### GitHub

```bash
git init
git add .
git commit -m "Aplicación de agendamiento de citas audiológicas"
git branch -M main
git remote add origin https://github.com/<usuario>/<repositorio>.git
git push -u origin main
```

### Vercel (recomendado)

1. Entrar a [vercel.com](https://vercel.com) e iniciar sesión con GitHub.
2. **Add New → Project** y seleccionar el repositorio.
3. Vercel detecta Next.js automáticamente; no se necesita configuración extra.
4. Clic en **Deploy**.

Cada `git push` a `main` genera un despliegue de producción automático; cada pull request genera una URL de previsualización.

> Cuando exista la API real, agregar `NEXT_PUBLIC_API_URL` en **Vercel → Project → Settings → Environment Variables**.

### Dokploy (servidor propio / VPS)

El repositorio incluye un `Dockerfile` de producción (build multietapa con `output: "standalone"`), así que también puede desplegarse en cualquier servidor con [Dokploy](https://dokploy.com):

1. En el panel de Dokploy: **Create Application** → proveedor **GitHub** → seleccionar `agendamiento-audiologia`, rama `main`.
2. Build Type: **Dockerfile** (lo detecta en la raíz). El contenedor expone el puerto **3000**.
3. En **Domains**, agregar el dominio propio (ej. `citas.tucentro.com`) apuntando el DNS al servidor; Dokploy genera el certificado HTTPS automáticamente.
4. Activar el auto-deploy con webhook para que cada `git push` despliegue solo.

> El mismo `Dockerfile` sirve para cualquier plataforma basada en Docker (Coolify, CapRover, Railway, etc.). Vercel lo ignora y usa su propio build, así que ambas opciones conviven sin conflicto.

---

## 🎨 Decisiones de diseño

- **Identidad de marca**: la paleta `brand` se define en `globals.css` con el naranja exacto del logo (`brand-500: #f2941d`); toda la UI usa esos tonos (no usar los naranjas genéricos de Tailwind). El logo se recrea en `Logo.tsx` (texto en mayúsculas + barra vertical).
- **La consulta gratis manda**: es la tarjeta destacada del paso "Tipo de atención" y el gancho principal de la landing, mostrando lo que incluye (audiometría de tonos puros y aéreos, consulta con audiólogo, demostración de audífonos Philips y prueba ACT). Los demás servicios quedan plegados bajo "¿Necesitas otro servicio?".
- **Sin selección de profesional**: menos pasos y menos fricción; el centro asigna el profesional y se informa en la pantalla de éxito y el comprobante.
- **Mobile first**: todo el flujo está diseñado primero para celular y escala a escritorio.
- **Accesibilidad para adultos mayores**: tipografía base de 16px+, botones de mínimo 48px de alto, alto contraste, `aria-*` en formularios, progreso y calendario, y soporte de `prefers-reduced-motion`.
- **Máquina de estados** (`useReducer`): cambiar el tipo de atención invalida fecha y hora automáticamente, evitando estados incoherentes.
- **Mocks determinísticos**: la disponibilidad se genera con un hash de servicio+fecha+hora, así los datos son estables entre navegaciones.

---

## 🧰 Tecnologías

| Tecnología | Uso |
|---|---|
| Next.js 15 (App Router) | Framework, rutas y SSR |
| React 19 | Componentes y hooks |
| TypeScript (strict) | Tipado del contrato de datos |
| Tailwind CSS v4 | Estilos utility-first, tema en CSS |
| ESLint 9 | Calidad de código |
