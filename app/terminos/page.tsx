// TODO: Reemplazar con textos legales definitivos del cliente
import Link from 'next/link';
import { Header } from '@/components/layout/Header';

export const metadata = {
  title: 'Términos y Condiciones — The Blind Spot',
};

export default function TerminosPage() {
  return (
    <>
      <Header />
      <main className="bg-tbs-cream text-tbs-navy min-h-screen pt-32 pb-24">
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <Link href="/" className="text-tbs-orange font-display font-700 text-body hover:underline mb-12 inline-block">
            ← Volver al inicio
          </Link>

          <h1 className="font-display font-black text-display-xl text-tbs-navy mb-4 leading-tight">
            Términos y Condiciones
          </h1>
          <p className="text-tbs-navy/50 text-body mb-16">Última actualización: mayo 2026</p>

          <div className="space-y-12 text-body text-tbs-navy/80 leading-relaxed">
            <section>
              <h2 className="font-display font-800 text-display-md text-tbs-navy mb-4">Aceptación de los términos</h2>
              <p className="mb-4">Al acceder y utilizar este sitio web, usted acepta quedar vinculado por estos Términos y Condiciones. Si no está de acuerdo con alguna parte de estos términos, le pedimos que no utilice nuestro sitio.</p>
              <p className="mb-4">The Blind Spot se reserva el derecho de modificar estos términos en cualquier momento. Las modificaciones entrarán en vigor en el momento de su publicación en este sitio.</p>
              <p>El uso continuado del sitio después de cualquier modificación implica su aceptación de los términos actualizados.</p>
            </section>

            <section>
              <h2 className="font-display font-800 text-display-md text-tbs-navy mb-4">Descripción del servicio</h2>
              <p className="mb-4">The Blind Spot es una consultora boutique de Recursos Humanos con sede en Caracas, Venezuela, que ofrece servicios de diagnóstico estratégico, diseño de soluciones de talento y dirección fraccionada de RRHH.</p>
              <p className="mb-4">Este sitio web tiene como propósito informar sobre nuestros servicios y facilitar el contacto inicial con potenciales clientes. La contratación de servicios específicos se formaliza mediante acuerdos independientes.</p>
              <p>Nos reservamos el derecho de rechazar solicitudes de servicio a nuestra discreción.</p>
            </section>

            <section>
              <h2 className="font-display font-800 text-display-md text-tbs-navy mb-4">Uso del sitio web</h2>
              <p className="mb-4">Este sitio es para uso personal y no comercial. Queda prohibido reproducir, distribuir o explotar comercialmente cualquier contenido de este sitio sin autorización expresa por escrito.</p>
              <p className="mb-4">Usted se compromete a no utilizar este sitio para actividades ilegales, para enviar comunicaciones no solicitadas, o para interferir con el funcionamiento normal del sitio.</p>
              <p>The Blind Spot se reserva el derecho de restringir el acceso al sitio a cualquier usuario que incumpla estas condiciones.</p>
            </section>

            <section>
              <h2 className="font-display font-800 text-display-md text-tbs-navy mb-4">Propiedad intelectual</h2>
              <p className="mb-4">Todos los contenidos de este sitio —incluyendo textos, imágenes, logotipos, diseño y código— son propiedad de The Blind Spot o sus licenciantes y están protegidos por las leyes de propiedad intelectual aplicables.</p>
              <p className="mb-4">Se permite la visualización y descarga de materiales de este sitio únicamente para uso personal y no comercial, siempre que se mantengan intactos todos los avisos de derechos de autor.</p>
              <p>El uso de los materiales de este sitio en otros sitios web o entornos en red está expresamente prohibido sin autorización previa.</p>
            </section>

            <section>
              <h2 className="font-display font-800 text-display-md text-tbs-navy mb-4">Limitación de responsabilidad</h2>
              <p className="mb-4">The Blind Spot no garantiza que el sitio estará disponible de forma ininterrumpida o libre de errores. El uso del sitio es bajo su propio riesgo.</p>
              <p className="mb-4">En ningún caso The Blind Spot será responsable por daños indirectos, incidentales o consecuentes derivados del uso o la imposibilidad de uso de este sitio.</p>
              <p>La responsabilidad máxima de The Blind Spot ante cualquier reclamación relacionada con este sitio no excederá el monto pagado por los servicios contratados en los últimos 12 meses.</p>
            </section>

            <section>
              <h2 className="font-display font-800 text-display-md text-tbs-navy mb-4">Ley aplicable</h2>
              <p className="mb-4">Estos términos se rigen e interpretan de conformidad con las leyes de la República Bolivariana de Venezuela.</p>
              <p className="mb-4">Cualquier disputa que surja en relación con estos términos será sometida a la jurisdicción exclusiva de los tribunales competentes de Caracas, Venezuela.</p>
              <p>Si alguna disposición de estos términos se considerara inválida o inaplicable, las demás disposiciones permanecerán en plena vigencia.</p>
            </section>

            <section>
              <h2 className="font-display font-800 text-display-md text-tbs-navy mb-4">Contacto</h2>
              <p className="mb-4">Para cualquier consulta relacionada con estos Términos y Condiciones, puede contactarnos en:</p>
              <p className="font-display font-700 text-tbs-navy">The Blind Spot HR Consulting</p>
              <p>Caracas, Venezuela</p>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
