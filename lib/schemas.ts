import { z } from 'zod';
import { painPoints } from '@/content/pain-points';

// Sin esto Zod prueba `new Function` en el navegador y el CSP lo reporta como violación.
z.config({ jitless: true });

/** Texto de una sola línea: sin saltos ni caracteres de control (parte va en el asunto del correo). */
const line = (min: number, max: number, message: string) =>
  z
    .string()
    .max(max, `Máximo ${max} caracteres`)
    .transform((v) => v.replace(/[\p{Cc}\p{Zl}\p{Zp}]+/gu, ' ').trim())
    .pipe(z.string().min(min, message));

export const contactSchema = z.object({
  painPoint: z.enum(painPoints.map((p) => p.id), 'Selecciona una opción'),
  companySize: z.enum(['1-10', '11-50', '51-200', '200+']),
  urgency: z.enum(['inmediato', '1-3meses', '3-6meses', 'explorando']),
  name: line(2, 100, 'Nombre requerido'),
  role: line(2, 100, 'Rol requerido'),
  company: line(2, 120, 'Empresa requerida'),
  email: z.string().trim().max(254, 'Email inválido').pipe(z.email('Email inválido')),
  phone: z
    .string()
    .trim()
    .regex(/^(\+?[0-9\s().-]{7,25})?$/, 'Teléfono inválido')
    .optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;
