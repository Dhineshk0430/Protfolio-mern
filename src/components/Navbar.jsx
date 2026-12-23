import { useState, useEffect } from 'react';
import { Menu, X, Download, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'daily-tasks', label: 'Daily Tasks' },
  { id: 'projects', label: 'Projects' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#171717]/95 backdrop-blur-xl border-b border-[#A66BFF]/25 shadow-[0_10px_35px_rgba(0,0,0,0.45)]'
          : 'bg-[#171717] border-b border-white/10'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 text-[#F8F7FA] focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF21A] text-[#171717] font-display font-extrabold text-sm shadow-[0_0_20px_rgba(255,242,26,0.35)] transition-transform duration-300 group-hover:scale-105">
            DK
          </span>
          <div className="leading-tight">
            <span className="block font-display text-sm sm:text-base font-bold tracking-tight text-[#F8F7FA]">
              Dhinesh <span className="text-[#FFF21A]">Kumar</span>
            </span>
            <span className="hidden sm:block text-[10px] font-mono-code uppercase tracking-widest text-[#A66BFF]">
              Full Stack
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative px-3.5 py-2 text-sm font-semibold rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'text-[#FFF21A] bg-white/5'
                    : 'text-[#F8F7FA]/80 hover:text-[#A66BFF] hover:bg-[#A66BFF]/10'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0.5 left-1/2 h-[3px] w-6 -translate-x-1/2 rounded-full bg-[#FFF21A] shadow-[0_0_10px_#FFF21A]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <a
            href={PROFILE.resumeUrl}
            download="Dhinesh_Kumar_R_Resume.pdf"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#FFF21A] px-4 py-2 text-xs font-bold uppercase tracking-wide text-[#171717] shadow-[0_0_20px_rgba(255,242,26,0.28)] transition-all duration-300 hover:bg-[#A66BFF] hover:text-[#F8F7FA] hover:shadow-[0_0_25px_rgba(166,107,255,0.45)]"
          >
            <Download className="h-3.5 w-3.5" />
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#A66BFF]/35 bg-white/5 text-[#F8F7FA] transition hover:border-[#FFF21A] hover:text-[#FFF21A] lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="border-t border-[#A66BFF]/25 bg-[#171717] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-[#FFF21A] text-[#171717]'
                      : 'text-[#F8F7FA]/90 hover:bg-[#A66BFF]/15 hover:text-[#A66BFF]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <Sparkles className="h-4 w-4" />}
                </a>
              );
            })}
            <a
              href={PROFILE.resumeUrl}
              download="Dhinesh_Kumar_R_Resume.pdf"
              onClick={() => setMenuOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl border border-[#FFF21A]/50 bg-[#FFF21A]/10 px-4 py-3 text-sm font-bold text-[#FFF21A]"
            >
              <Download className="h-4 w-4" />
              Download Resume PDF
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
