import React, { useEffect, useMemo, useState } from 'react';
import {
  Wrench,
  ArrowRight,
  ArrowLeft,
  Phone
} from 'lucide-react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { ServiceItem } from '../types';

interface ServicesViewProps {
  services: ServiceItem[];
}

const slugifyService = (title: string): string =>
  title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const ServicesView: React.FC<ServicesViewProps> = ({ services }) => {
  const { slug } = useParams<{ slug?: string }>();
  const navigate = useNavigate();

  const selectedService = useMemo(
    () =>
      slug
        ? services.find((s) => slugifyService(s.title) === slug || s.id === slug)
        : undefined,
    [services, slug]
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(services.map((s) => s.category).filter(Boolean)));
    return ['All', ...unique];
  }, [services]);

  const [activeCategory, setActiveCategory] = useState<string>('All');

  useEffect(() => {
    if (selectedService) {
      document.title = `${selectedService.title} | Services | Nkaisosela Suppliers & General Dealers`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [selectedService]);

  const displayedServices = useMemo(() => {
    if (selectedService) {
      return services.filter((s) => s.id !== selectedService.id);
    }
    if (activeCategory === 'All') return services;
    return services.filter((s) => s.category === activeCategory);
  }, [services, selectedService, activeCategory]);

  return (
    <div className="max-w-6xl mx-auto space-y-12 page-enter pb-6">
      {/* Editorial Header */}
      <header className="border-b border-slate-200 pb-8 pt-2">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">
              Our Services
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-[1.1] [text-wrap:balance]">
              Supply &amp; General Dealing Directory
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Practical, dependable supply lines across general wholesale, construction aggregates, transport logistics, spare parts, and agricultural inputs.
            </p>
          </div>

          {selectedService ? (
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft size={16} />
              <span>All Services</span>
            </Link>
          ) : (
            <p className="text-xs font-medium text-slate-500 tabular-nums whitespace-nowrap shrink-0">
              {displayedServices.length} of {services.length} services
            </p>
          )}
        </div>

        {/* Category Filter Tabs (only on directory overview) */}
        {!selectedService && categories.length > 2 && (
          <div
            className="flex flex-wrap items-center gap-2 pt-6"
            role="tablist"
            aria-label="Filter services by category"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Focused Selected Service Spotlight when viewing /services/:slug */}
      {selectedService && (
        <section
          aria-label={selectedService.title}
          className="bg-white border border-slate-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          <div className="lg:col-span-5 bg-slate-100 min-h-[240px] lg:min-h-[320px]">
            {selectedService.imageUrl ? (
              <img
                src={selectedService.imageUrl}
                alt={selectedService.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-400">
                <Wrench size={36} />
              </div>
            )}
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium text-cyan-700">
                <span>{selectedService.category || 'General Supply'}</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="text-slate-500">Nationwide Dispatch</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-snug">
                {selectedService.title}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {selectedService.desc}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                to={`/contact?service=${encodeURIComponent(selectedService.title)}`}
                className="min-h-[44px] px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Request a Quotation</span>
                <ArrowRight size={16} />
              </Link>
              <a
                href="tel:+260970426228"
                className="min-h-[44px] px-5 py-3 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-lg font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                <Phone size={15} />
                <span>+260 970 426 228</span>
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Services Grid */}
      <section className="space-y-6">
        {selectedService && (
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              More Services
            </h2>
            <Link
              to="/services"
              className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
            >
              View Full Directory
            </Link>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedServices.map((service) => {
            const serviceSlug = slugifyService(service.title) || service.id;
            const serviceUrl = `/services/${serviceSlug}`;

            return (
              <article
                key={service.id}
                onClick={() => navigate(serviceUrl)}
                className="group cursor-pointer bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-indigo-300 hover:shadow-md transition-all duration-200 flex flex-col h-full"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  {service.imageUrl ? (
                    <img
                      src={service.imageUrl}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400">
                      <Wrench size={28} />
                    </div>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col space-y-3">
                  <p className="text-xs font-semibold text-cyan-700">
                    {service.category || 'General Supply'}
                  </p>
                  <h3 className="text-lg font-bold text-slate-900 leading-snug">
                    <Link
                      to={serviceUrl}
                      onClick={(e) => e.stopPropagation()}
                      className="hover:text-indigo-600 transition-colors"
                    >
                      {service.title}
                    </Link>
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed line-clamp-3 flex-1">
                    {service.desc}
                  </p>
                  <div className="pt-4 mt-1 border-t border-slate-100 flex items-center justify-between gap-4">
                    <Link
                      to={`/contact?service=${encodeURIComponent(service.title)}`}
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                    >
                      <span>Request Quote</span>
                      <ArrowRight size={14} />
                    </Link>
                    <Link
                      to={serviceUrl}
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Closing Quotation Band */}
      <section className="bg-slate-950 text-white rounded-2xl p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Need a Custom Supply Quotation?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Share your required items, quantities, and delivery province for a fast proforma response.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <Link
            to="/contact?service=General%20Quotation"
            className="min-h-[44px] px-6 py-3 bg-cyan-400 hover:bg-cyan-300 text-slate-950 rounded-lg font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Request a Quote</span>
            <ArrowRight size={16} />
          </Link>
          <a
            href="tel:+260970426228"
            className="min-h-[44px] px-5 py-3 border border-white/25 hover:bg-white/10 text-white rounded-lg font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            <Phone size={15} />
            <span>Call Office</span>
          </a>
        </div>
      </section>
    </div>
  );
};

export default ServicesView;
