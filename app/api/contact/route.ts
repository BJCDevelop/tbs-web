import { NextResponse } from 'next/server';
import { contactSchema } from '@/lib/schemas';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const data = contactSchema.parse(body);

    // TODO: Integrar Resend cuando el cliente provea API key y dominio verificado
    // FUTURO: Integrar con Notion API para volcar leads a una base de datos.
    // El cliente planea adquirir Notion premium este mes (mayo 2026).
    // Cuando esté listo, usar @notionhq/client para crear entries en su DB.
    // Ref: https://developers.notion.com/docs/create-a-notion-integration
    console.log('[CONTACT FORM SUBMISSION]', data);

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid data' }, { status: 400 });
  }
}
