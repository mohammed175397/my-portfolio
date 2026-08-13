import { useState, useEffect } from 'react';
import { navLinks } from '../../data/content';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-6 md:pt-8">
      <nav
        className="hidden items-center rounded-full border border-white/20 bg-black/50 px-8 py-3 shadow-lg backdrop-blur-md md:flex"
        aria-label="Main navigation"
      >
        <ul className="flex items-center gap-7 lg:gap-9">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-bold text-white transition-opacity hover:opacity-75 lg:text-base"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex w-full justify-center md:hidden">
        <button
          type="button"
          className="flex items-center gap-3 rounded-full border border-white/20 bg-black/50 px-5 py-3 shadow-lg backdrop-blur-md"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          <span className="text-sm font-bold text-white">Menu</span>
          <div className="flex w-4 flex-col gap-1">
            <span
              className={[
                'block h-0.5 w-full bg-white transition-all duration-300',
                menuOpen && 'translate-y-1.5 rotate-45',
              ].join(' ')}
            />
            <span
              className={[
                'block h-0.5 w-full bg-white transition-all duration-300',
                menuOpen && 'opacity-0',
              ].join(' ')}
            />
            <span
              className={[
                'block h-0.5 w-full bg-white transition-all duration-300',
                menuOpen && '-translate-y-1.5 -rotate-45',
              ].join(' ')}
            />
          </div>
        </button>
      </div>

      {menuOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-sm md:hidden">
          <nav
            className="flex flex-col items-center gap-8 rounded-3xl border border-white/20 bg-black/70 px-12 py-10 backdrop-blur-md"
            aria-label="Mobile navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-lg font-bold text-white transition-opacity hover:opacity-75"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
