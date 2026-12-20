import React, { useState, useEffect, createContext, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

// Language Context
export const LanguageContext = createContext({ lang: 'id', setLang: (_: string) => {} });
export const useLanguage = () => useContext(LanguageContext);

function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));

  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
    setDark(next);
  };

  return (
    <button
      onClick={toggle}
      className="w-9 h-9 rounded-full flex items-center justify-center text-text-muted hover:text-text-primary transition-colors cursor-pointer"
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {dark ? (
        <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="4" />
          <path strokeLinecap="round" d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4l1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" />
        </svg>
      )}
    </button>
  );
}

export default function Navbar() {
  const { lang, setLang } = useLanguage();
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
      if (!isHomePage) return;
      const sections = ['home', 'about', 'experience', 'techstack', 'portfolio', 'certificates', 'contact'];
      const scrollPosition = window.scrollY + 200;
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && element.offsetTop <= scrollPosition && (element.offsetTop + element.offsetHeight) > scrollPosition) {
          setActiveSection(section);
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHomePage]);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = ''; };
    }
  }, [isMobileOpen]);

  const navLinks = [
    { name: lang === 'id' ? 'Tentang' : 'About', id: 'about' },
    { name: lang === 'id' ? 'Pengalaman' : 'Experience', id: 'experience' },
    { name: lang === 'id' ? 'Keahlian' : 'Skills', id: 'techstack' },
    { name: lang === 'id' ? 'Proyek' : 'Projects', id: 'portfolio' },
    { name: lang === 'id' ? 'Sertifikasi' : 'Certificates', id: 'certificates' },
    { name: lang === 'id' ? 'Kontak' : 'Contact', id: 'contact' },
  ];

  const handleNavClick = (id: string) => {
    setIsMobileOpen(false);
    document.body.style.overflow = '';
    if (!isHomePage) {
      window.location.href = `/#${id}`;
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const linkClass = (active: boolean) =>
    `text-[13px] transition-colors duration-200 ${active ? 'text-text-primary' : 'text-text-muted hover:text-text-primary'}`;

  return (
    <>
      <nav className={`fixed w-full z-50 top-0 transition-[background,border-color] duration-300 border-b ${
        isScrolled || isMobileOpen ? 'glass-strong border-glass-border' : 'bg-transparent border-transparent'
      }`}>
        <div className="max-w-6xl mx-auto px-6 h-14 flex justify-between items-center">
          <Link to="/" className="text-[15px] font-semibold text-text-primary tracking-tight">
            Arya Suhendra
          </Link>

          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <button key={link.id} onClick={() => handleNavClick(link.id)} className={`${linkClass(isHomePage && activeSection === link.id)} cursor-pointer`}>
                {link.name}
              </button>
            ))}
            <Link to="/blog" className={linkClass(location.pathname === '/blog')}>Blog</Link>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
              className="w-9 h-9 rounded-full text-[13px] font-medium text-text-muted hover:text-text-primary transition-colors cursor-pointer"
              aria-label={lang === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'}
            >
              {lang === 'id' ? 'EN' : 'ID'}
            </button>
            <ThemeToggle />
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden w-9 h-9 flex flex-col justify-center items-center gap-[5px]"
              aria-label="Menu"
              aria-expanded={isMobileOpen}
            >
              <motion.span animate={isMobileOpen ? { rotate: 45, y: 3.5 } : { rotate: 0, y: 0 }} className="block w-[18px] h-[1.5px] bg-text-primary rounded" />
              <motion.span animate={isMobileOpen ? { rotate: -45, y: -3 } : { rotate: 0, y: 0 }} className="block w-[18px] h-[1.5px] bg-text-primary rounded" />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 glass-strong pt-20 px-8 lg:hidden"
          >
            <div className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className="text-left text-2xl font-semibold text-text-primary"
                >
                  {link.name}
                </button>
              ))}
              <Link
                to="/blog"
                onClick={() => { setIsMobileOpen(false); document.body.style.overflow = ''; }}
                className="text-2xl font-semibold text-text-primary"
              >
                Blog
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
