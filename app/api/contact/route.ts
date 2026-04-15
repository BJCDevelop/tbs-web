import { NextResponse } from 'next/server';
import { contactSchema } from '@/lib/schemas';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const data = contactSchema.parse(body);

    // TODO: Integrar Resend cuando el cliente provea API key y dominio verificado
    console.log('[CONTACT FORM SUBMISSION]', data);

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid data' }, { status: 400 });
  }
}
