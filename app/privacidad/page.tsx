// TODO: Reemplazar con textos legales definitivos del cliente
import Link from 'next/link';
import { Header } from '@/components/layout/Header';

export const metadata = {
  title: 'Política de Privacidad — The Blind Spot',
};

export default function PrivacidadPage() {
  return (
    <>
      <Header />
      <main className="bg-tbs-cream text-tbs-navy min-h-screen pt-32 pb-24">
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <Link href="/" className="text-tbs-orange font-display font-700 text-body hover:underline mb-12 inline-block">
            ← Volver al inicio
          </Link>

          <h1 className="font-display font-black text-display-xl text-tbs-navy mb-4 leading-tight">
            Política de Privacidad
          </h1>
          <p className="text-tbs-navy/50 text-body mb-16">Última actualización: mayo 2026</p>

          <div className="space-y-12 text-body text-tbs-navy/80 leading-relaxed">
            <section>
              <h2 className="font-display font-800 text-display-md text-tbs-navy mb-4">Información que recopilamos</h2>
              <p className="mb-4">Recopilamos información que usted nos proporciona directamente a través de nuestros formularios de contacto, incluyendo nombre, empresa, correo electrónico y la descripción de sus necesidades de consultoría.</p>
              <p className="mb-4">También podemos recopilar información de uso del sitio web de manera anónima para mejorar la experiencia del usuario, como páginas visitadas y tiempo de sesión.</p>
              <p>No recopilamos información sensible ni datos de pago a través de este sitio.</p>
            </section>

            <section>
              <h2 className="font-display font-800 text-display-md text-tbs-navy mb-4">Cómo usamos tu información</h2>
              <p className="mb-4">La información recopilada se utiliza exclusivamente para responder a sus consultas, programar sesiones diagnósticas y brindar los servicios de consultoría solicitados.</p>
              <p className="mb-4">Podemos utilizar su dirección de correo electrónico para enviarle información relevante sobre nuestros servicios, siempre con la posibilidad de cancelar la suscripción en cualquier momento.</p>
              <p>No utilizamos sus datos para publicidad de terceros ni para perfilamiento automatizado.</p>
            </section>

            <section>
              <h2 className="font-display font-800 text-display-md text-tbs-navy mb-4">Compartir información con terceros</h2>
              <p className="mb-4">The Blind Spot no vende, alquila ni comparte su información personal con terceros con fines comerciales.</p>
              <p className="mb-4">Podemos compartir información con proveedores de servicios tecnológicos que nos ayudan a operar el sitio (como servicios de correo transaccional), bajo acuerdos de confidencialidad estrictos.</p>
              <p>En caso de requerimiento legal, podemos estar obligados a revelar información conforme a la ley venezolana aplicable.</p>
            </section>

            <section>
              <h2 className="font-display font-800 text-display-md text-tbs-navy mb-4">Seguridad de los datos</h2>
              <p className="mb-4">Implementamos medidas técnicas y organizativas razonables para proteger su información contra acceso no autorizado, pérdida o divulgación indebida.</p>
              <p className="mb-4">La transmisión de datos a través de nuestro sitio se realiza mediante conexiones cifradas (HTTPS).</p>
              <p>Ningún sistema de seguridad es infalible; en caso de incidente, le notificaremos de manera oportuna conforme a las regulaciones aplicables.</p>
            </section>

            <section>
              <h2 className="font-display font-800 text-display-md text-tbs-navy mb-4">Tus derechos</h2>
              <p className="mb-4">Usted tiene derecho a acceder, corregir o solicitar la eliminación de sus datos personales en cualquier momento.</p>
              <p className="mb-4">Para ejercer estos derechos, puede contactarnos directamente por correo electrónico. Procesaremos su solicitud en un plazo máximo de 30 días hábiles.</p>
              <p>También puede solicitar que limitemos el procesamiento de sus datos o que le proporcionemos una copia de los mismos en formato portable.</p>
            </section>

            <section>
              <h2 className="font-display font-800 text-display-md text-tbs-navy mb-4">Contacto</h2>
              <p className="mb-4">Para cualquier consulta relacionada con esta política de privacidad o el tratamiento de sus datos personales, puede contactarnos en:</p>
              <p className="font-display font-700 text-tbs-navy">The Blind Spot HR Consulting</p>
              <p>Caracas, Venezuela</p>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
