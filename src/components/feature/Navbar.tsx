import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const LOGO_URL = 'https://static.readdy.ai/image/8054a7de0b572fc3037c5f8704bad458/736734e6a52fcc0235b507a306be8d4e.jpeg';
const PHONE = '(615) 593-0904';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'bg-white shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 cursor-pointer">
            <div className="w-12 h-12 flex items-center justify-center">
              <img
                src={LOGO_URL}
                alt="Green Matters Landscaping Logo"
                className="w-12 h-12 object-contain rounded-none"
              />
            </div>
            <div className="hidden sm:block">
              <span
                className={`font-bold text-lg leading-tight block transition-colors duration-300 ${
                  scrolled || menuOpen ? 'text-[#1E4D2B]' : 'text-white'
                }`}
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Green Matters
              </span>
              <span
                className={`text-xs tracking-widest uppercase transition-colors duration-300 ${
                  scrolled || menuOpen ? 'text-[#4A7C59]' : 'text-green-200'
                }`}
              >
                Landscaping
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium tracking-wide transition-all duration-200 cursor-pointer whitespace-nowrap relative group ${
                  scrolled
                    ? isActive(link.path)
                      ? 'text-[#1E4D2B]'
                      : 'text-gray-700 hover:text-[#1E4D2B]'
                    : isActive(link.path)
                    ? 'text-white'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-[#C85A3F] transition-all duration-200 ${
                    isActive(link.path) ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href={`tel:${PHONE.replace(/\D/g, '')}`}
              className="hidden lg:flex items-center gap-2 bg-[#C85A3F] text-white text-sm font-semibold px-5 py-2.5 rounded-full whitespace-nowrap hover:bg-[#b34d34] transition-colors duration-200 cursor-pointer"
            >
              <div className="w-4 h-4 flex items-center justify-center">
                <i className="ri-phone-fill text-sm" />
              </div>
              {PHONE}
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`md:hidden w-10 h-10 flex items-center justify-center rounded-lg transition-colors cursor-pointer ${
                scrolled || menuOpen ? 'text-gray-800 hover:bg-gray-100' : 'text-white hover:bg-white/20'
              }`}
              aria-label="Toggle menu"
            >
              <i className={`text-xl ${menuOpen ? 'ri-close-line' : 'ri-menu-3-line'}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`py-3 px-4 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  isActive(link.path)
                    ? 'bg-[#1E4D2B]/10 text-[#1E4D2B]'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:6155930904"
              className="mt-3 flex items-center justify-center gap-2 bg-[#C85A3F] text-white text-sm font-semibold px-5 py-3 rounded-full whitespace-nowrap cursor-pointer"
            >
              <div className="w-4 h-4 flex items-center justify-center">
                <i className="ri-phone-fill text-sm" />
              </div>
              Call (615) 593-0904
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
