import type { Metadata } from 'next';
import { League_Spartan, Crimson_Pro } from 'next/font/google';
import './globals.css';

const leagueSpartan = League_Spartan({
  subsets: ['latin'],
  weight: ['400', '500', '700', '800', '900'],
  variable: '--font-league-spartan',
  display: 'swap',
});

const crimsonPro = Crimson_Pro({
  subsets: ['latin'],
  style: ['italic'],
  weight: ['400', '500', '600'],
  variable: '--font-crimson-pro',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://theblindspothr.com'),
  title: {
    default: 'The Blind Spot — Where others see processes, we see people',
    template: '%s | The Blind Spot',
  },
  description:
    'Consultoría boutique de talento para empresas en crecimiento. Diagnóstico estratégico, soluciones co-creadas y Fractional HR Partner. Caracas, Venezuela.',
  keywords: [
    'consultoría rrhh',
    'fractional hr partner',
    'headhunting disruptivo',
    'cultura organizacional',
    'okrs',
    'caracas',
    'venezuela',
  ],
  openGraph: {
    type: 'website',
    locale: 'es_VE',
    url: 'https://theblindspothr.com',
    siteName: 'The Blind Spot',
    title: 'The Blind Spot — Where others see processes, we see people',
    description: 'Consultoría boutique de talento. Diagnóstico, co-creación, Fractional HR.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`${leagueSpartan.variable} ${crimsonPro.variable} h-full`}
    >
      <body className="min-h-full flex flex-col font-display">{children}</body>
    </html>
  );
}
