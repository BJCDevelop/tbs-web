'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { TBSLogo } from '@/components/logo/TBSLogo';

const navLinks = [
  { label: 'Manifiesto',  href: '#manifiesto' },
  { label: 'Alianzas',    href: '#alianzas' },
  { label: 'Metodología', href: '#metodologia' },
  { label: 'Resultados',  href: '#resultados' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? 'bg-tbs-navy/80 backdrop-blur-xl border-b border-tbs-cream/10' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo — siempre cream: el header vive sobre secciones navy o transparente sobre navy */}
            <a href="#" aria-label="The Blind Spot — ir al inicio">
              <TBSLogo theme="light" />
            </a>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-8" aria-label="Navegación principal">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-tbs-cream/80 hover:text-tbs-cream text-body font-display font-500 transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contacto"
                onClick={(e) => handleNavClick(e, '#contacto')}
                className="px-5 py-2.5 bg-tbs-orange text-tbs-cream font-display font-800 text-body hover:bg-tbs-peach transition-colors duration-200"
              >
                Sesión Diagnóstica
              </a>
            </nav>

            {/* Mobile menu button */}
            <button
              className="md:hidden text-tbs-cream p-2"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 bg-tbs-navy flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-8" aria-label="Menú móvil">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 + 0.1 }}
                  className="text-display-md text-tbs-cream font-display font-800 hover:text-tbs-orange transition-colors duration-200"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#contacto"
                onClick={(e) => handleNavClick(e, '#contacto')}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.08 + 0.1 }}
                className="mt-4 px-8 py-4 bg-tbs-orange text-tbs-cream font-display font-800 text-display-md hover:bg-tbs-peach transition-colors duration-200"
              >
                Sesión Diagnóstica
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
