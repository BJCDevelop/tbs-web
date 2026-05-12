import Image from 'next/image';
import { site } from '@/content/site';

const navLinks = [
  { label: 'Manifiesto',  href: '#manifiesto' },
  { label: 'Alianzas',    href: '#alianzas' },
  { label: 'Metodología', href: '#metodologia' },
  { label: 'Contacto',    href: '#contacto' },
];

export function Footer() {
  return (
    <footer className="bg-tbs-navy text-tbs-cream py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Col 1: Logo + quote */}
          <div className="flex flex-col gap-6">
            <Image src="/logo/Recurso_316.png" alt="The Blind Spot" height={120} width={300} className="w-48 h-auto" />
            <p className="font-editorial italic text-tbs-cream/70 text-body-lg leading-relaxed max-w-xs">
              &ldquo;Demostrando que el camino más seguro hacia el éxito es invertir en su gente.&rdquo;
            </p>
          </div>

          {/* Col 2: Nav */}
          <nav aria-label="Footer navigation" className="flex flex-col gap-3">
            <p className="text-caption uppercase tracking-widest text-tbs-orange font-700 mb-2">Navegación</p>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-tbs-cream/70 hover:text-tbs-cream transition-colors duration-200 text-body"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Col 3: Contact */}
          <div className="flex flex-col gap-3">
            <p className="text-caption uppercase tracking-widest text-tbs-orange font-700 mb-2">Contacto</p>
            <a
              href={`mailto:${site.contact.email}`}
              className="text-tbs-cream/70 hover:text-tbs-cream transition-colors duration-200 text-body"
            >
              {site.contact.email}
            </a>
            <a
              href="https://instagram.com/theblindspot.hr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-tbs-cream/70 hover:text-tbs-cream transition-colors duration-200 text-body"
            >
              {site.contact.instagram}
            </a>
            <p className="text-tbs-cream/50 text-body">{site.contact.location}</p>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-12 pt-8 border-t border-tbs-cream/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-tbs-cream/40 text-caption">
            © 2026 The Blind Spot · All rights reserved · Built with care.
          </p>
          <div className="flex items-center gap-4">
            <a href="/privacidad" className="text-tbs-cream/40 hover:text-tbs-cream/70 text-caption transition-colors duration-200">Privacidad</a>
            <span className="text-tbs-cream/20 text-caption">·</span>
            <a href="/terminos" className="text-tbs-cream/40 hover:text-tbs-cream/70 text-caption transition-colors duration-200">Términos</a>
            <span className="text-tbs-cream/20 text-caption">·</span>
            <p className="text-tbs-cream/20 text-caption">theblindspothr.com</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
