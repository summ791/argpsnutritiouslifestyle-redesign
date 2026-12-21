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

  const isActive = (path: string) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0b1e14] border-b border-[#c9a24b]/25 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20 lg:h-24">
          {/* Logo & Brand Name */}
          <div className="flex-shrink-0 flex items-center gap-2 md:gap-3 lg:gap-4 cursor-pointer group" onClick={() => navigate('/')}>
             <img 
               src="https://raw.githubusercontent.com/summ791/argpsapp2/main/logo.jpg" 
               alt="ARGPS Logo" 
               className="h-10 md:h-12 lg:h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
             />
             <div className="flex flex-col justify-center">
                <span className="font-serif text-lg md:text-xl lg:text-2xl font-bold text-[#f7f0df] leading-none transition-all">ARGPS</span>
                <span className="text-[10px] md:text-[11px] lg:text-xs uppercase tracking-[0.15em] text-[#c9a24b] font-semibold mt-0.5 md:mt-1">Nutritious Lifestyle</span>
             </div>
          </div>

          <div className="flex min-w-0 items-center gap-3 lg:gap-8">
            <nav className="hidden items-center space-x-4 lg:flex lg:space-x-10 [@media_(hover:none)_and_(pointer:coarse)_and_(min-width:900px)_and_(max-width:1023px)]:flex">
              {visibleNavLinks.map((link) => (
                <RouterNavLink
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium transition-colors duration-200 ${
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
                  className="bg-[#c9a24b] text-[#1d1605] px-4 lg:px-6 py-2 md:py-2.5 rounded-lg font-medium hover:bg-[#e8c97a] transition-colors shadow-sm text-xs md:text-sm tracking-wide transform hover:-translate-y-0.5 duration-200 whitespace-nowrap"
                >
                  Get Started
                </button>
            </div>
          </div>

          <button
            id="urw4wl"
            type="button"
            className="md:hidden text-[#f7f0df] z-50"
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
          className="md:hidden absolute left-0 right-0 top-full z-40 border-t border-gray-100 bg-white shadow-lg"
        >
          <div className="flex flex-col px-4 py-3">
            {visibleNavLinks.map((link) => (
              <RouterNavLink
                key={link.name}
                to={link.path}
                className={`rounded-md px-3 py-3 text-sm font-medium transition-colors duration-200 ${
                  isActive(link.path)
                    ? 'bg-primary-50 text-primary-700 font-semibold'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-primary-600'
                }`}
              >
                {link.name}
              </RouterNavLink>
            ))}
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="mt-3 bg-[#c9a24b] text-[#1d1605] px-4 py-3 rounded-lg font-medium hover:bg-[#e8c97a] transition-colors shadow-sm text-sm tracking-wide"
            >
              Get Started
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
