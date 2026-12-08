import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { painPoints } from '@/content/pain-points';
import { hitRateLimit } from '@/lib/rate-limit';
import { contactSchema } from '@/lib/schemas';

const MAX_BODY_CHARS = 10_000;

// FUTURO: volcar los leads a Notion cuando el cliente tenga su base lista.

function fail(error: string, status: number, headers?: HeadersInit) {
  return NextResponse.json({ success: false, error }, { status, headers });
}

// En Vercel estas cabeceras las escribe la plataforma; el cliente no puede falsificarlas.
function clientIp(req: Request): string {
  return (
    req.headers.get('x-real-ip') ??
    req.headers.get('x-forwarded-for')?.split(',')[0].trim() ??
    'desconocida'
  );
}

export async function POST(req: Request) {
  // Exigir JSON obliga al navegador a hacer preflight: otro sitio no puede enviar el formulario.
  if (!req.headers.get('content-type')?.toLowerCase().startsWith('application/json')) {
    return fail('Solicitud inválida.', 415);
  }
  if (Number(req.headers.get('content-length') ?? 0) > MAX_BODY_CHARS) {
    return fail('Solicitud demasiado larga.', 413);
  }

  let body: unknown;
  try {
    const text = await req.text();
    if (text.length > MAX_BODY_CHARS) return fail('Solicitud demasiado larga.', 413);
    body = JSON.parse(text);
  } catch {
    return fail('Solicitud inválida.', 400);
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return fail('Revisa los datos del formulario.', 400);
  const data = parsed.data;

  const retryAfter = hitRateLimit(clientIp(req));
  if (retryAfter > 0) {
    return fail('Recibimos varios mensajes seguidos desde tu conexión. Espera unos minutos.', 429, {
      'Retry-After': String(retryAfter),
    });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.RESEND_TO_EMAIL;
  if (!apiKey || !from || !to) {
    console.error('Contacto: falta RESEND_API_KEY, RESEND_FROM_EMAIL o RESEND_TO_EMAIL.');
    return fail('No pudimos enviar tu mensaje.', 503);
  }

  // Texto plano a propósito: no hay HTML donde inyectar nada.
  const text = [
    `Nombre: ${data.name}`,
    `Rol: ${data.role}`,
    `Empresa: ${data.company}`,
    `Email: ${data.email}`,
    `Teléfono: ${data.phone || '—'}`,
    '',
    `Motivo: ${painPoints.find((p) => p.id === data.painPoint)?.label}`,
    `Personas en la empresa: ${data.companySize}`,
    `Urgencia: ${data.urgency}`,
  ].join('\n');

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from,
      to,
      replyTo: data.email,
      subject: `Nuevo contacto: ${data.name} (${data.company})`,
      text,
    });
    if (error) {
      console.error('Contacto: error de Resend:', error.name, error.message);
      return fail('No pudimos enviar tu mensaje.', 502);
    }
  } catch (err) {
    console.error('Contacto: fallo al llamar a Resend:', err instanceof Error ? err.message : 'desconocido');
    return fail('No pudimos enviar tu mensaje.', 502);
  }

  return NextResponse.json({ success: true });
}
