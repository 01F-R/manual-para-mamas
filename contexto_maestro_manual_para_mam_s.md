# CONTEXTO MAESTRO DEL PROYECTO: MANUAL PARA MAMÁS (HULT PRIZE UCSUR)

## 1. Perfil y Rol
- **Desarrollador:** José Francisco Roca Mansilla (Estudiante de Ingeniería de Software, 3er ciclo - UCSUR).
- **Rol en el equipo:** Único encargado de Ingeniería / Desarrollo Web MVP.
- **Stack técnico:** Next.js 15 (App Router), TypeScript, Tailwind CSS v4, Lucide Icons (`lucide-react`).
- **Herramientas activas:** Google Antigravity + GitHub Student Developer Pack (GitHub Copilot Pro activo) + Vercel.

## 2. Repositorio, Despliegue y Rutas Locales
- **Carpeta local:** `C:\Users\Admin\Desktop\MVP_V2`
- **GitHub:** `https://github.com/01F-R/manual-para-mamas` (rama `main`).
- **Hosting en vivo:** Vercel (conectado automáticamente a `main` mediante `git push`).
- **Comando para correr en local:** `cd C:\Users\Admin\Desktop\MVP_V2` y luego `npm run dev` (abre `http://localhost:3000`).
- **Comando para publicar cambios:** `git add .` -> `git commit -m "cambio"` -> `git push`.

## 3. Reglas de Negocio y Precios Oficiales (`precios HACKTON.pdf`)
- **Suscripción Calendario IA:** `S/. 12.90 / mes` (incluye **5 usos gratuitos** por cuenta antes del bloqueo/paywall).
- **Chat IA Nutricional:** Gratuito con límite de **3 consultas diarias** (con historial en pantalla, detecta edad escrita en la pregunta como "5 meses" y no descuenta usos si la pregunta es fuera de tema).
- **Meetings / Eventos presenciales y online:**
  1. Café entre mamás: `S/. 69.00` (Comisión pasarela: `S/. 3.50`)
  2. Brunch entre mamás: `S/. 99.00`
  3. Taller creativo con brunch: `S/. 119.00` (Comisión pasarela: `S/. 4.89`)
  4. Meeting con especialistas: `S/. 129.00` (Comisión pasarela: `S/. 5.58`)
  5. Meeting con influencer: `S/. 179.00` (Comisión pasarela: `S/. 6.96`)
  - *Adicional opcional:* Cuidado infantil/bebés (`+ S/. 25.00`).

## 4. Arquitectura del Código (`src/`)
- `src/types/index.ts`: Interfaces TypeScript del sistema.
- `src/data/events.ts`: Los 5 meetings, comisiones, costos y métricas SaaS.
- `src/data/safety.ts`: Recetas peruanas (0-24m), consejos, motor contextual del Chat IA, semáforo de alertas y teléfonos de emergencia Perú (`SAMU 106`, `Bomberos 116`, `MINSA 113`, `PNP 105`).
- `src/data/community.ts` y `policies.ts`: Foro de comunidad y las 8 políticas de seguridad.
- `src/context/AppContext.tsx`: Estado global en `localStorage` (sesión, edad del bebé, contadores `3/3` y `5/5`, reservas y `juryMode`).
- `src/app/`: Rutas `/`, `/registro`, `/primer-acceso`, `/dashboard`, `/comunidad`, `/eventos/[slug]`, `/seguridad` (con las 3 pestañas exactas del diseño nuevo: `Recetas`, `Consejos y Emergencias`, `+ Consultar a la IA`), `/calendario-ia` y `/politicas`.
- **Modo Jurado / Finanzas:** Botón en la barra superior (`Navbar.tsx`) que muestra comisiones, márgenes por evento, proyecciones SaaS y un botón para reiniciar los contadores demo (`3/3` y `5/5`).

## 5. Datos Técnicos Entregados a Finanzas
- **Lanzamiento MVP actual:** `S/. 0` (capas gratuitas Vercel + estado local).
- **Inversión inicial lanzamiento comercial:** `S/. 1,800 – S/. 2,500` (base de datos real, pasarela Culqi/Mercado Pago, dominio y configuración).
- **Costo operativo mensual comercial:** `S/. 180 – S/. 350/mes` (servidores/DB) + `~S/. 60/mes` (Zoom Pro para meetings online) + `~S/. 3.00/usuaria activa` (variable API IA).