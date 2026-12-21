import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NavLink as RouterNavLink, useLocation, useNavigate } from 'react-router-dom';
import { NavLink } from '../types';

const navLinks: NavLink[] = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Courses', path: '/courses' },
  { name: 'Services', path: '/services' },
  { name: 'Contact', path: '/contact' },
];

export const Header: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const visibleNavLinks = location.pathname === '/about'
    ? navLinks.filter(link => link.path !== '/courses')
    : navLinks;

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setIsMobileMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isMobileMenuOpen]);

  const isActive = (path: string) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0b1e14] border-b border-[#c9a24b]/25 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20 lg:h-24">
          {/* Logo & Brand Name */}
          <button type="button" aria-label="ARGPS Nutritious Lifestyle — home" className="flex min-w-0 flex-shrink items-center gap-2 text-left md:gap-3 lg:gap-4 group min-h-[44px]" onClick={() => navigate('/')}>
             <img 
               src="https://raw.githubusercontent.com/summ791/argpsapp2/main/logo.jpg" 
               alt="ARGPS Logo" 
               className="h-10 w-10 shrink-0 rounded-full object-cover md:h-12 md:w-12 lg:h-16 lg:w-16 transition-transform duration-300 group-hover:scale-105"
             />
             <div className="flex min-w-0 flex-col justify-center">
                <span className="font-serif text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-[#f7f0df] leading-none transition-all">ARGPS</span>
                <span className="text-[10px] md:text-[11px] lg:text-xs uppercase tracking-[0.1em] sm:tracking-[0.15em] whitespace-nowrap text-[#c9a24b] font-semibold mt-0.5 md:mt-1">Nutritious Lifestyle</span>
             </div>
          </button>

          <div className="flex min-w-0 items-center gap-3 lg:gap-8">
            <nav className="hidden items-center space-x-4 lg:flex lg:space-x-10 [@media_(hover:none)_and_(pointer:coarse)_and_(min-width:900px)_and_(max-width:1023px)]:flex">
              {visibleNavLinks.map((link) => (
                <RouterNavLink
                  key={link.name}
                  to={link.path}
                  aria-current={isActive(link.path) ? 'page' : undefined}
                  className={`inline-flex min-h-[44px] items-center text-sm font-medium transition-colors duration-200 ${
                    isActive(link.path)
                      ? 'text-[#e8c97a] font-semibold border-b-2 border-[#c9a24b] pb-1'
                      : 'text-[#f7f0df]/85 hover:text-[#e8c97a] pb-1 border-b-2 border-transparent'
                  }`}
                >
                  {link.name}
                </RouterNavLink>
              ))}
            </nav>
            <div className="hidden border-l border-[#f7f0df]/20 pl-4 lg:block lg:pl-8 [@media_(hover:none)_and_(pointer:coarse)_and_(min-width:900px)_and_(max-width:1023px)]:block">
                <button 
                  onClick={() => navigate('/contact')}
                  className="min-h-[44px] bg-[#c9a24b] text-[#1d1605] px-4 lg:px-6 py-2 md:py-2.5 rounded-lg font-medium hover:bg-[#e8c97a] transition-colors shadow-sm text-xs md:text-sm tracking-wide transform hover:-translate-y-0.5 duration-200 whitespace-nowrap"
                >
                  Get Started
                </button>
            </div>
          </div>

          <button
            id="urw4wl"
            type="button"
            className="lg:hidden grid h-11 w-11 shrink-0 place-items-center rounded-full text-[#f7f0df] z-50"
            onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMobileMenuOpen ? (
              <X className="h-7 w-7" aria-hidden="true" strokeWidth={2.5} />
            ) : (
              <Menu className="h-7 w-7" aria-hidden="true" strokeWidth={2.5} />
            )}
          </button>

          </div>
      </div>
      {isMobileMenuOpen && (
        <nav
          id="mobile-navigation"
          className="lg:hidden absolute left-0 right-0 top-full z-40 max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-[#c9a24b]/25 bg-[#0b1e14] shadow-lg"
        >
          <div className="flex flex-col px-4 py-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
            {visibleNavLinks.map((link) => (
              <RouterNavLink
                key={link.name}
                to={link.path}
                aria-current={isActive(link.path) ? 'page' : undefined}
                className={`flex min-h-[48px] items-center rounded-md px-3 py-3 text-base font-medium transition-colors duration-200 ${
                  isActive(link.path)
                    ? 'bg-[#c9a24b]/15 text-[#e8c97a] font-semibold'
                    : 'text-[#f7f0df]/90 hover:bg-white/5 hover:text-[#e8c97a]'
                }`}
              >
                {link.name}
              </RouterNavLink>
            ))}
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="mt-3 min-h-[52px] bg-[#c9a24b] text-[#1d1605] px-4 py-3 rounded-lg font-medium hover:bg-[#e8c97a] transition-colors shadow-sm text-sm tracking-wide"
            >
              Get Started
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
