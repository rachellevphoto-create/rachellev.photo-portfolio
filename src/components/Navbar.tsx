import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Languages, Menu, Moon, Sun, X } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { useTheme } from '../i18n/ThemeContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { lang, t, toggleLang } = useLang();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the phone menu when the page changes.
  useEffect(() => setMenuOpen(false), [location.pathname]);

  const navLinks = [
    { to: '/', label: t.nav.gallery },
    { to: '/projects', label: t.nav.projects },
    { to: '/services', label: t.nav.services },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
  ];

  // Evoto course landing page: a static file in public/evoto-course, not a React route.
  const evotoHref = `${import.meta.env.BASE_URL}evoto-course/`;
  const arrow = lang === 'he' ? '←' : '→';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        menuOpen
          ? 'bg-white shadow-sm dark:bg-bg-dark dark:border-b dark:border-surface-dark'
          : scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-sm dark:bg-bg-dark/90 dark:shadow-none dark:border-b dark:border-surface-dark'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 md:px-10">
        <Link to="/" className="block overflow-hidden" style={{ width: 140, height: 48 }}>
          <img
            src={`${import.meta.env.BASE_URL}images/${theme === 'dark' ? 'logo-darkmode.png' : 'logo.png'}`}
            alt={t.nav.brand}
            style={{ width: 140, height: 48, objectFit: 'contain' }}
          />
        </Link>

        <div className="flex items-center gap-3 md:gap-6">
          <ul className="hidden items-center gap-6 lg:flex lg:gap-8">
            {navLinks.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  className={`text-sm font-medium tracking-widest uppercase transition-colors duration-200 ${
                    location.pathname === to
                      ? 'text-coral'
                      : 'text-teal dark:text-gray-light hover:text-coral'
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={evotoHref}
                className="inline-flex items-center gap-1.5 rounded-full bg-coral px-4 py-1.5 text-sm font-medium tracking-widest text-white transition-colors hover:bg-coral-light"
              >
                {t.nav.evotoCourse}
                <span aria-hidden="true">{arrow}</span>
              </a>
            </li>
          </ul>

          <button
            onClick={toggleTheme}
            className="flex h-8 w-8 items-center justify-center rounded-full text-teal transition-colors hover:text-coral dark:text-gray-light dark:hover:text-coral"
            aria-label="Toggle dark mode"
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>

          <button
            onClick={toggleLang}
            className="flex items-center gap-1.5 rounded-full border border-gray-light px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-teal transition-colors hover:border-coral hover:text-coral dark:border-surface-dark dark:text-gray-light dark:hover:border-coral dark:hover:text-coral"
            aria-label="Toggle language"
          >
            <Languages size={14} />
            {lang === 'en' ? 'עב' : 'EN'}
          </button>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center text-teal transition-colors hover:text-coral dark:text-gray-light lg:hidden"
            aria-label={t.nav.menu}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <ul className="border-t border-gray-light px-6 pb-6 pt-2 dark:border-surface-dark lg:hidden">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <Link
                to={to}
                className={`block py-3 text-base font-medium uppercase tracking-widest ${
                  location.pathname === to ? 'text-coral' : 'text-teal dark:text-gray-light'
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
          <li>
            <a href={evotoHref} className="flex items-center gap-2 py-3 text-base font-medium tracking-widest text-coral">
              {t.nav.evotoCourse}
              <span aria-hidden="true">{arrow}</span>
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
