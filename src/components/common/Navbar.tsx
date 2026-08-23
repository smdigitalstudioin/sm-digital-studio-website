import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSite } from '../../context/SiteContext';
import { Menu, X, ArrowRight, Phone, ChevronDown, Lock, ShoppingCart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Logo } from './Logo';

export function Navbar() {
  const { contactInfo } = useSite();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [location.pathname]);

  // Recommended sequence:
  // HOME | ABOUT | SERVICES | PORTFOLIO | PRICING | PROCESS | ORDER NOW | TRACK ORDER | CONTACT
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    {
      name: 'Services',
      path: '/services',
      hasDropdown: true,
      subItems: [
        { name: 'Web Development', path: '/services#websites' },
        { name: 'Dashboard Solutions', path: '/services#dashboards' },
        { name: 'Graphic Design', path: '/services#design' },
        { name: 'Video Editing', path: '/services#video' },
        { name: 'Branding Solutions', path: '/services#branding' },
      ],
    },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Process', path: '/process' },
    {
      name: 'Order Now',
      path: '/checkout',
      isOrderBadge: true,
    },
    { name: 'Track Order', path: '/track-order' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  const phoneHref = `tel:${(contactInfo.phone || '+916385205126').replace(/[^0-9+]/g, '')}`;

  return (
    <header
      id="main-navbar-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm py-3'
          : 'bg-white py-3.5 border-b border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2">
          {/* Logo */}
          <Link
            id="nav-logo-link"
            to="/"
            className="flex items-center group focus:outline-none rounded-xl shrink-0"
          >
            <Logo size="md" variant="light" showTagline={true} />
          </Link>

          {/* Center Navigation Links (Desktop) */}
          <nav id="desktop-nav-menu" className="hidden lg:flex items-center gap-4 xl:gap-6 text-xs font-semibold">
            {navLinks.map((link) => {
              const active = isActive(link.path);

              if (link.isOrderBadge) {
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                      active
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200/80'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>{link.name}</span>
                  </Link>
                );
              }

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    <Link
                      to={link.path}
                      className={`flex items-center gap-1 py-1 transition-colors ${
                        active ? 'text-blue-600 font-bold' : 'text-slate-700 hover:text-blue-600'
                      }`}
                    >
                      <span>{link.name}</span>
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesDropdownOpen ? 'rotate-180' : ''}`} />
                    </Link>

                    {/* Dropdown Menu */}
                    <AnimatePresence>
                      {servicesDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.98 }}
                          transition={{ duration: 0.15 }}
                          className="absolute top-full left-0 mt-2 w-56 rounded-2xl bg-white border border-slate-100 shadow-xl shadow-slate-900/10 p-2 z-50"
                        >
                          {link.subItems?.map((sub) => (
                            <Link
                              key={sub.name}
                              to={sub.path}
                              className="block px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-700 hover:text-blue-600 hover:bg-blue-50/60 transition-colors"
                            >
                              {sub.name}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative py-1 transition-colors ${
                    active ? 'text-blue-600 font-bold' : 'text-slate-700 hover:text-blue-600'
                  }`}
                >
                  <span>{link.name}</span>
                  {active && (
                    <motion.div
                      layoutId="activeNavUnderline"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-600 rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Buttons (Desktop) */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-3 shrink-0">
            {/* Phone Icon Circle */}
            <a
              href={phoneHref}
              aria-label="Call SM Digital Studio"
              className="w-9 h-9 rounded-full border border-slate-200 hover:border-blue-500 hover:text-blue-600 text-slate-700 flex items-center justify-center transition-colors bg-white shadow-xs"
              title={contactInfo.phone || '+91 63852 05126'}
            >
              <Phone className="w-3.5 h-3.5" />
            </a>

            {/* Cart Icon / Direct Checkout Mini Link */}
            <Link
              id="nav-cart-btn"
              to="/checkout"
              className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all ${
                location.pathname === '/checkout'
                  ? 'border-blue-600 bg-blue-50 text-blue-600'
                  : 'border-slate-200 hover:border-blue-500 hover:text-blue-600 text-slate-700 bg-white shadow-xs'
              }`}
              title="Cart / Predefined Package Checkout"
            >
              <ShoppingCart className="w-4 h-4" />
            </Link>

            {/* GET A QUOTE — Strongest Visual CTA Button */}
            <Link
              id="nav-request-quote-btn"
              to="/request-quote"
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-700 hover:to-indigo-800 text-white font-extrabold text-xs flex items-center gap-2 shadow-md shadow-blue-500/25 hover:shadow-lg hover:shadow-blue-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all group"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>

            {/* Admin CMS Mini Link */}
            <Link
              to="/admin"
              className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              title="Admin CMS"
            >
              <Lock className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-1.5 sm:gap-2">
            <Link
              to="/checkout"
              aria-label="Order Cart"
              className="p-2 rounded-full border border-slate-200 text-slate-700 bg-white shadow-xs"
              title="Order Cart"
            >
              <ShoppingCart className="w-4 h-4" />
            </Link>

            {/* Mobile Strongest CTA */}
            <Link
              to="/request-quote"
              className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-extrabold shadow-sm shadow-blue-500/20"
            >
              Get a Quote
            </Link>

            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Mobile Menu"
              className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-slate-200 overflow-hidden shadow-xl"
          >
            <div className="px-5 pt-3 pb-6 space-y-1.5">
              {navLinks.map((link) => {
                const active = isActive(link.path);
                if (link.isOrderBadge) {
                  return (
                    <Link
                      key={link.name}
                      to={link.path}
                      className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-emerald-50 text-emerald-800 text-sm font-bold border border-emerald-200/80"
                    >
                      <span className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        Order Now (Predefined Packages)
                      </span>
                      <ArrowRight className="w-4 h-4 text-emerald-600" />
                    </Link>
                  );
                }
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`block px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      active
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}

              {/* Prominent Mobile Get a Quote in Drawer */}
              <div className="pt-2">
                <Link
                  to="/request-quote"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md shadow-blue-500/25"
                >
                  <span>Get a Free Custom Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <Link
                  to="/admin"
                  className="font-medium text-slate-500 hover:text-slate-800 flex items-center gap-1.5"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Admin CMS</span>
                </Link>
                <a
                  href={phoneHref}
                  className="font-bold text-emerald-600 flex items-center gap-1"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{contactInfo.phone || '+91 63852 05126'}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
