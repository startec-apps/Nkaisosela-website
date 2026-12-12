import React from 'react';
import {
  Award,
  Zap,
  Users,
  ShieldCheck,
  Truck,
  CheckCircle2,
  ArrowRight,
  Star,
  MapPin
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Testimonial } from '../types';

interface WhyChooseUsViewProps {
  testimonials?: Testimonial[];
  siteName?: string;
}

const pillars = [
  {
    icon: <Award size={24} />,
    title: 'Quality Assurance',
    desc: 'Every item is checked carefully before dispatch so you always receive reliable, standard-compliant goods.'
  },
  {
    icon: <Zap size={24} />,
    title: 'Competitive Pricing',
    desc: 'Direct supplier partnerships let us keep prices fair and transparent without cutting quality.'
  },
  {
    icon: <Users size={24} />,
    title: 'Customer Focus',
    desc: 'Friendly, responsive support tailored to your schedule and exact requirements.'
  },
  {
    icon: <Truck size={24} />,
    title: 'Nationwide Delivery',
    desc: 'From our central Kapiri Mposhi hub, we coordinate timely deliveries across all provinces in Zambia.'
  },
  {
    icon: <ShieldCheck size={24} />,
    title: 'Full Legal Compliance',
    desc: 'Registered under the Companies Act No. 10 of 2017 (PACRA 120220042415) and ZRA (TPIN 2000795009).'
  },
  {
    icon: <CheckCircle2 size={24} />,
    title: 'Close Supervision',
    desc: 'Directors and technical staff closely oversee every order from quote to final delivery.'
  }
];

const WhyChooseUsView: React.FC<WhyChooseUsViewProps> = ({ testimonials = [], siteName = 'Nkaisosela Suppliers & General Dealers' }) => {
  return (
    <div className="space-y-12 page-enter w-full overflow-x-hidden pb-14">
      {/* Header Section */}
      <section className="text-center max-w-4xl mx-auto space-y-4 pt-4 px-4">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600">
          Why Choose Us
        </p>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 leading-[1.1] tracking-tight uppercase">
          Dependable Supply &amp; <span className="text-indigo-600">General Dealing</span>
        </h1>
        <p className="text-base sm:text-lg text-slate-500 font-medium leading-relaxed max-w-2xl mx-auto">
          {siteName} combines full legal compliance, central logistics, and hands-on leadership to deliver reliable products and services across Zambia.
        </p>
      </section>

      {/* Core Pillars Grid */}
      <section className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
        {pillars.map((pillar, idx) => (
          <div
            key={pillar.title}
            className="group bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-cyan-200 transition-all duration-300 flex flex-col space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="h-12 w-12 bg-slate-900 text-cyan-400 rounded-xl flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                {pillar.icon}
              </div>
              <span className="text-xs font-bold text-slate-300 tracking-widest">
                0{idx + 1}
              </span>
            </div>
            <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">
              {pillar.title}
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed flex-1">
              {pillar.desc}
            </p>
          </div>
        ))}
      </section>

      {/* Central Hub & Credentials */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">
              Built on Trust
            </p>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight uppercase">
              Your Long-Term Supply Partner
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Clear pricing, timely delivery, and strict quality checks ensure every client receives reliable value.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-400 pt-1">
              <MapPin size={15} className="text-cyan-400 shrink-0" />
              <span>Kapiri Mposhi, Central Province, Zambia</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 bg-white/5 border border-white/10 rounded-2xl space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">PACRA Registration</p>
              <p className="text-lg font-mono font-bold text-white">120220042415</p>
              <p className="text-xs text-slate-400">Companies Act No. 10 of 2017</p>
            </div>
            <div className="p-5 bg-white/5 border border-white/10 rounded-2xl space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">ZRA TPIN</p>
              <p className="text-lg font-mono font-bold text-white">2000795009</p>
              <p className="text-xs text-slate-400">Full Tax Compliance</p>
            </div>
            <div className="p-5 bg-white/5 border border-white/10 rounded-2xl space-y-1 sm:col-span-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Coverage</p>
              <p className="text-base font-bold text-white">All 10 Provinces Across Zambia</p>
              <p className="text-xs text-slate-400">Serving commercial, mining, public, and individual clients</p>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials if available */}
      {testimonials.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 space-y-6">
          <div className="text-center space-y-1">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 uppercase tracking-tight">What Our Clients Say</h2>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Client feedback</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.slice(0, 4).map((t) => (
              <div key={t.id} className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm space-y-4">
                <div className="flex text-amber-500 gap-1">
                  {[...Array(t.rating || 5)].map((_, i) => (
                    <Star key={i} size={15} fill="currentColor" />
                  ))}
                </div>
                <p className="text-slate-600 text-sm sm:text-base italic leading-relaxed">"{t.quote}"</p>
                <div className="pt-3 border-t border-slate-100 flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-600 text-sm">
                    {t.clientName.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{t.clientName}</h4>
                    <p className="text-xs font-semibold text-cyan-600">{t.companyName}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-4">
        <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">
          Ready to Work With Us?
        </h2>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/services"
            className="w-full sm:w-auto px-7 py-3.5 bg-slate-900 text-white rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-indigo-600 transition-colors inline-flex items-center justify-center gap-2"
          >
            Explore Services <ArrowRight size={15} />
          </Link>
          <Link
            to="/contact"
            className="w-full sm:w-auto px-7 py-3.5 border border-slate-200 text-slate-900 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-slate-50 transition-colors inline-flex items-center justify-center"
          >
            Request a Quote
          </Link>
        </div>
      </section>
    </div>
  );
};

export default WhyChooseUsView;
