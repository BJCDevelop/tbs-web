# The Blind Spot — Demo Web

Demo navegable del sitio one-page para **The Blind Spot (TBS)**, consultora boutique de RRHH con sede en Caracas, Venezuela. Fundada por Kevin Machado y Valentina Pereira.

## Stack

- **Next.js 16** (App Router) · **TypeScript** strict
- **Tailwind CSS v4** — configuración custom en `globals.css`
- **Framer Motion** — animaciones de entrada, parallax, formulario
- **React Hook Form + Zod** — formulario conversacional con validación
- **Lucide React** — íconos

## Correr en local

```bash
npm install
npm run dev
# Abre http://localhost:3000
```

## Build para producción

```bash
npm run build
npm start
```

## Deploy en Vercel

```bash
vercel deploy
```

## Variables de entorno

Copiar `.env.example` a `.env.local` y completar los valores:

| Variable            | Descripción                                   |
|---------------------|-----------------------------------------------|
| `RESEND_API_KEY`    | API key de Resend para envío de emails        |
| `RESEND_FROM_EMAIL` | Email remitente verificado en Resend          |
| `RESEND_TO_EMAIL`   | Email donde llegan los formularios            |

## TODOs antes de entregar al cliente

- [ ] Integrar Resend en `/app/api/contact/route.ts` (esperando API key + dominio)
- [ ] Reemplazar placeholders de galería con fotos reales del cliente
- [ ] Validar todo el copy con Kevin y Valentina
- [ ] Actualizar número de WhatsApp en `components/ui/WhatsAppFloat.tsx`
- [ ] Confirmar URL de Instagram
- [ ] Logo SVG oficial cuando el cliente lo provea
