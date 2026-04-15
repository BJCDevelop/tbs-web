import { z } from 'zod';

export const contactSchema = z.object({
  painPoint: z.string().min(1, 'Seleccioná un punto de dolor'),
  companySize: z.enum(['1-10', '11-50', '51-200', '200+']),
  urgency: z.enum(['inmediato', '1-3meses', '3-6meses', 'explorando']),
  name: z.string().min(2, 'Nombre requerido'),
  role: z.string().min(2, 'Rol requerido'),
  company: z.string().min(2, 'Empresa requerida'),
  email: z.string().email('Email inválido'),
  phone: z.string().optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;
