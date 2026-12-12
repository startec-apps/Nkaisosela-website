import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation, Navigate, useNavigate } from 'react-router-dom';
import { ShieldCheck, Menu, X } from 'lucide-react';
import { STATIC_CONTENT } from './data/staticContent';
import Home from './components/Home';
import AboutView from './components/AboutView';
import ServicesView from './components/ServicesView';
import WhyChooseUsView from './components/WhyChooseUsView';
import ContactView from './components/ContactView';
import CareersView from './components/CareersView';
import AIChat from './components/AIChat';
import ChatWidget from './components/ChatWidget';

const App: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const content = STATIC_CONTENT;

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Redirect legacy hash URLs (e.g., /#/services -> /services)
  useEffect(() => {
    if (window.location.hash && window.location.hash.startsWith('#/')) {
      const cleanPath = window.location.hash.slice(1);
      navigate(cleanPath, { replace: true });
    }
  }, [navigate]);

  // Sync scroll state and document title on route changes
  useEffect(() => {
    setIsScrolled(window.scrollY > 50);
    const siteName = content.settings.site_name || 'Nkaisosela Suppliers & General Dealers';
    const path = location.pathname;

    let pageTitle = siteName;
    if (path === '/about') pageTitle = `About Us | ${siteName}`;
    else if (path === '/services') pageTitle = `Services | ${siteName}`;
    else if (path.startsWith('/services/')) pageTitle = `Service Details | ${siteName}`;
    else if (path === '/why-choose-us') pageTitle = `Why Choose Us | ${siteName}`;
    else if (path === '/careers') pageTitle = `Careers | ${siteName}`;
    else if (path === '/contact') pageTitle = `Contact Us | ${siteName}`;
    else if (path === '/chat') pageTitle = `Customer Chat | ${siteName}`;
    document.title = pageTitle;

    const canonicalUrl = `https://nkaisoselasuppliers.com${path === '/' ? '/' : path}`;
    const canonicalLink = document.querySelector("link[rel='canonical']");
    if (canonicalLink) canonicalLink.setAttribute('href', canonicalUrl);
    const ogUrl = document.querySelector("meta[property='og:url']");
    if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);
  }, [location.pathname, content.settings.site_name]);

  // Dynamic Favicon Update
  useEffect(() => {
    const siteIcon = content.settings.site_icon;
    if (siteIcon) {
      const link: HTMLLinkElement | null = document.querySelector("link[rel~='icon']");
      if (link) {
        link.href = siteIcon;
      } else {
        const newLink = document.createElement('link');
        newLink.rel = 'icon';
        newLink.href = siteIcon;
        document.getElementsByTagName('head')[0].appendChild(newLink);
      }
    }
  }, [content.settings.site_icon]);

  return (
    <div className="flex flex-col min-h-screen bg-white w-full overflow-x-hidden font-['Inter']">
      <ScrollToTop />

      {/* Minimalist Floating Header with consistent high-contrast readability */}
      <header
        className={`fixed top-0 left-0 right-0 z-[1000] w-full transition-all duration-300 ${
          location.pathname !== '/' || isScrolled
            ? 'bg-slate-900/95 backdrop-blur-md border-b border-white/10 shadow-lg py-4'
            : 'bg-gradient-to-b from-slate-950/85 via-slate-950/40 to-transparent py-5 sm:py-6'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 flex items-center justify-between gap-4">
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="h-8 w-8 bg-cyan-400 rounded-lg flex items-center justify-center text-slate-900 rotate-12 group-hover:rotate-0 transition-transform overflow-hidden">
              {content.settings.site_icon ? (
                <img src={content.settings.site_icon} className="w-full h-full object-cover" alt="Logo" />
              ) : (
                <ShieldCheck size={20} />
              )}
            </div>
            <span className="text-xl font-bold tracking-tight text-white uppercase">
              {content.settings.site_name ? content.settings.site_name.split(' ')[0] : 'Nkaisosela'}
            </span>
          </Link>

          {/* Centered Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
            <HeaderNavLink to="/" label="Home" />
            <HeaderNavLink to="/about" label="About Us" />
            <HeaderNavLink to="/services" label="Services" />
            <HeaderNavLink to="/why-choose-us" label="Why Choose Us" />
            <HeaderNavLink to="/contact" label="Contact" />
          </nav>

          {/* Header CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact?service=General%20Quotation"
              className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-cyan-400 text-slate-950 font-semibold text-xs uppercase tracking-wider hover:bg-cyan-300 transition-colors"
            >
              Request Quote
            </Link>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2.5 text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 h-[100dvh] bg-slate-950 p-8 sm:p-12 flex flex-col gap-5 overflow-y-auto animate-in fade-in slide-in-from-right-full duration-300 z-[1100]">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <span className="text-lg font-bold tracking-tight text-white uppercase">
                {content.settings.site_name ? content.settings.site_name.split(' ')[0] : 'Nkaisosela'}
              </span>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <X size={28} />
              </button>
            </div>
            <div className="flex flex-col gap-5 py-4">
              <MobileHeaderLink to="/" label="Home" onClick={() => setIsMobileMenuOpen(false)} />
              <MobileHeaderLink to="/about" label="About Us" onClick={() => setIsMobileMenuOpen(false)} />
              <MobileHeaderLink to="/services" label="Services" onClick={() => setIsMobileMenuOpen(false)} />
              <MobileHeaderLink to="/why-choose-us" label="Why Choose Us" onClick={() => setIsMobileMenuOpen(false)} />
              <MobileHeaderLink to="/careers" label="Careers" onClick={() => setIsMobileMenuOpen(false)} />
              <MobileHeaderLink to="/contact" label="Contact" onClick={() => setIsMobileMenuOpen(false)} />
            </div>
            <div className="mt-auto border-t border-white/10 pt-6">
              <Link
                to="/contact?service=General%20Quotation"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full py-4 rounded-xl bg-cyan-400 text-slate-950 font-bold text-sm uppercase tracking-wider flex items-center justify-center hover:bg-cyan-300 transition-colors"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 w-full">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                services={content.services}
                clients={content.clients}
                faqs={content.faqs}
                testimonials={content.testimonials}
                gallery={content.gallery}
                settings={content.settings}
              />
            }
          />
          <Route path="/about" element={<div className="pt-24 sm:pt-28 px-4 sm:px-8 lg:px-12 pb-14"><AboutView team={content.team} gallery={content.gallery} /></div>} />
          <Route path="/services" element={<div className="pt-24 sm:pt-28 px-4 sm:px-8 lg:px-12 pb-14"><ServicesView services={content.services} /></div>} />
          <Route path="/services/:slug" element={<div className="pt-24 sm:pt-28 px-4 sm:px-8 lg:px-12 pb-14"><ServicesView services={content.services} /></div>} />
          <Route path="/why-choose-us" element={<div className="pt-24 sm:pt-28 px-4 sm:px-8 lg:px-12 pb-14"><WhyChooseUsView testimonials={content.testimonials} siteName={content.settings.site_name} /></div>} />
          <Route path="/careers" element={<div className="pt-24 sm:pt-28 px-4 sm:px-8 lg:px-12 pb-14"><CareersView jobs={content.careers} /></div>} />
          <Route path="/contact" element={<div className="pt-24 sm:pt-28 px-4 sm:px-8 lg:px-12 pb-14"><ContactView /></div>} />
          <Route path="/chat" element={<div className="pt-24 sm:pt-28 px-4 sm:px-8 lg:px-12 pb-14"><AIChat data={content.products} content={content} /></div>} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>

      <footer className="bg-slate-950 text-white py-14 px-6 sm:px-12 border-t border-white/5">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="col-span-1 md:col-span-2 space-y-3">
            <h3 className="text-xl font-bold uppercase tracking-tight">{content.settings.site_name || 'Nkaisosela Suppliers & General Dealers'}</h3>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Your trusted partner for reliable supply, procurement, and general dealing across Zambia.
            </p>
            <p className="text-xs text-slate-500">
              PACRA Reg. {content.settings.pacra_id || '120220042415'} · ZRA TPIN {content.settings.tpin || '2000795009'}
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">Company</h4>
            <ul className="space-y-2.5 text-slate-400 text-sm">
              <li><Link to="/about" className="hover:text-cyan-400 transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-cyan-400 transition-colors">Services</Link></li>
              <li><Link to="/why-choose-us" className="hover:text-cyan-400 transition-colors">Why Choose Us</Link></li>
              <li><Link to="/careers" className="hover:text-cyan-400 transition-colors">Careers</Link></li>
              <li><Link to="/contact" className="hover:text-cyan-400 transition-colors">Contact</Link></li>
              <li><Link to="/chat" className="hover:text-cyan-400 transition-colors">Customer Chat</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">Contact</h4>
            <ul className="space-y-2.5 text-slate-400 text-sm">
              <li>{content.settings.address || 'Chanika Lodge, Shop #3, Kapiri Mposhi'}</li>
              <li>
                <a href={`mailto:${content.settings.email || 'info@nkaisoselasuppliers.com'}`} className="hover:text-cyan-400 transition-colors">
                  {content.settings.email || 'info@nkaisoselasuppliers.com'}
                </a>
              </li>
              <li>
                <a href="tel:+260970426228" className="hover:text-cyan-400 transition-colors">
                  {content.settings.phone || '+260 970 426 228'}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </footer>

      <ChatWidget content={content} />
    </div>
  );
};

const isRouteActive = (to: string, pathname: string): boolean => {
  if (to === '/') {
    return pathname === '/';
  }
  return pathname === to || pathname.startsWith(`${to}/`);
};

const HeaderNavLink: React.FC<{ to: string; label: string }> = ({ to, label }) => {
  const location = useLocation();
  const isActive = isRouteActive(to, location.pathname);
  return (
    <Link
      to={to}
      aria-current={isActive ? 'page' : undefined}
      className={`text-[13px] pb-1 transition-colors border-b-2 whitespace-nowrap ${
        isActive
          ? 'text-cyan-400 font-semibold border-cyan-400'
          : 'text-slate-200 font-medium border-transparent hover:text-cyan-300'
      }`}
    >
      {label}
    </Link>
  );
};

const MobileHeaderLink: React.FC<{ to: string; label: string; onClick: () => void }> = ({ to, label, onClick }) => {
  const location = useLocation();
  const isActive = isRouteActive(to, location.pathname);
  return (
    <Link
      to={to}
      onClick={onClick}
      aria-current={isActive ? 'page' : undefined}
      className={`text-2xl font-bold transition-colors flex items-center gap-3 ${
        isActive ? 'text-cyan-400' : 'text-white hover:text-cyan-300'
      }`}
    >
      {isActive && <span className="h-2 w-2 rounded-full bg-cyan-400 shrink-0" />}
      <span>{label}</span>
    </Link>
  );
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    if (!pathname.startsWith('/services/')) {
      window.scrollTo(0, 0);
    }
  }, [pathname]);
  return null;
};

export default App;
