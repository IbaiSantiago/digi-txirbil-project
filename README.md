# TXIRBIL Planta 4.0

> Plataforma web de gestión de planta para **TXIRBIL Mecanizados S.L.** (empresa ficticia)
> Proyecto de **Digitalización aplicada a los sectores productivos** · 2ª evaluación

| | |
|---|---|
| **Autor/a** | _Nombre y apellidos_ |
| **Web publicada** | _https://....vercel.app_ |
| **Usuarios de prueba** | _Ver la entrega en el aula virtual (nunca pongas contraseñas aquí)_ |

---

## 1. Qué es

**TXIRBIL Planta 4.0** es la plataforma web de digitalización de TXIRBIL
Mecanizados S.L., un taller ficticio de mecanizado de precisión situado en
Bizkaia. Su objetivo es reunir la información de producción, órdenes de
fabricación, calidad e incidencias que antes se gestionaba en papel y hojas de
cálculo, para facilitar el seguimiento de planta y la toma de decisiones.

La aplicación se construye con **Next.js 16 (App Router), React 19,
TypeScript y Tailwind CSS**, con componentes de interfaz basados en shadcn/ui.
La autenticación y los datos se gestionan con **Supabase** (`@supabase/ssr` y
PostgreSQL con RLS). El proyecto incluye **Recharts** para visualizaciones y
**Vercel AI SDK con Google Gemini** como tecnología prevista para los módulos
de IA. La aplicación está preparada para su despliegue en Vercel.

## 2. Funcionalidades
_Marca lo que está terminado y añade capturas en `docs/capturas/`._

- [x] Portada e identidad visual
- [ ] Inicio de sesión y roles (dirección, calidad, operario, cliente)
- [x] Consulta de órdenes de fabricación (relaciones, filtros y paginación de 25)
- [x] Formulario de parte de producción con observaciones vinculadas a incidencias
- [ ] Panel de control con KPI (OEE, rechazo, OTD, no calidad)
- [ ] Clasificador de incidencias con IA
- [ ] Asistente «Pregunta a la planta»
- [ ] Aviso legal, privacidad y cookies

El registro del parte requiere ejecutar [`supabase/03-registrar-parte-produccion.sql`](supabase/03-registrar-parte-produccion.sql)
en el Editor SQL de Supabase. La función usa el rol de la sesión (`SECURITY
INVOKER`) y mantiene las comprobaciones de RLS.

## 3. Arquitectura

```mermaid
flowchart LR
    U[Persona usuaria] --> B[Navegador<br/>Next.js + React]
    B --> P[Páginas públicas<br/>Portada y legal]
    B --> A[Páginas privadas<br/>/protected/*]
    B --> F[Formularios de autenticación]
    A --> X[Proxy de Next.js<br/>comprobación de sesión]
    F --> S[Supabase Auth<br/>sesión y confirmación]
    X --> S
    A --> N[Componentes de servidor<br/>Next.js]
    N --> D[(Supabase PostgreSQL<br/>consultas protegidas por RLS)]
    N -.->|IA prevista, solo servidor| G[Google Gemini]
    V[Variables de entorno del servidor] -. claves privadas .-> N
    V -. clave pública de Supabase .-> B
```

Las rutas bajo `/protected` se protegen mediante el proxy de Next.js y la
sesión de Supabase. Los permisos sobre los datos deben aplicarse también en
PostgreSQL mediante **RLS**. La URL y la clave pública de Supabase se configuran
como variables `NEXT_PUBLIC_*`; cualquier clave privada (por ejemplo, la de
Gemini o `service_role`) debe permanecer en variables de entorno del servidor,
nunca en el navegador. El asistente Gemini aparece en el diagrama como
integración prevista; no se debe considerar funcional hasta implementar y
proteger sus rutas de servidor.

## 4. Datos y analítica
_Tablas usadas, KPI calculados y las 3 conclusiones de negocio más importantes que has descubierto._

## 5. Seguridad
_Roles, políticas RLS, gestión de secretos y resumen de la auditoría (enlace a `docs/checklist-seguridad.md`)._

## 6. Inteligencia artificial
_Qué hace la IA, qué modelo se usa, qué datos se le envían y cuáles no, el system prompt, la precisión medida y la clasificación de riesgo según el AI Act._

## 7. Proceso
- Diario de prompts: [`docs/diario-de-prompts.md`](docs/diario-de-prompts.md)
- Fichas de sprint: [`docs/sprints/`](docs/sprints/)

## 8. Tecnologías
Next.js · TypeScript · Tailwind CSS · shadcn/ui · Supabase · Vercel · Recharts · Vercel AI SDK · Google Gemini · GitHub Copilot

---
<sub>Plantilla basada en el *Next.js + Supabase Starter* (MIT). Para la puesta en marcha, consulta [`docs/00-guia-de-arranque.md`](docs/00-guia-de-arranque.md).</sub>
