import React, { useState } from 'react';
import {
  MapPin,
  Target,
  Building2,
  ShieldCheck,
  ExternalLink,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { TeamMember, GalleryProject } from '../types';
import { WELCOME_TEAM_IMAGE } from './Home';

interface AboutViewProps {
  team: TeamMember[];
  gallery: GalleryProject[];
}

const CORE_VALUES = [
  {
    num: '01',
    title: 'Compliance',
    desc: 'Full PACRA and ZRA statutory compliance on every transaction.'
  },
  {
    num: '02',
    title: 'Customer First',
    desc: 'Practical guidance tailored to your specifications and schedule.'
  },
  {
    num: '03',
    title: 'Prompt Service',
    desc: 'Coordinated dispatch from Kapiri Mposhi to all 10 provinces.'
  },
  {
    num: '04',
    title: 'Innovation',
    desc: 'A skilled, motivated team continuously improving procurement efficiency.'
  },
  {
    num: '05',
    title: 'Integrity',
    desc: 'Honest communication and transparent pricing in every deal.'
  }
];

const DEFAULT_LEADERSHIP: Array<{ name: string; role: string; imageUrl?: string }> = [
  { name: 'Aaron Ngulube', role: 'Operations Manager', imageUrl: '' },
  { name: 'Mercy Chilekwa', role: 'Director', imageUrl: '' },
  { name: 'Catherine Ngulube', role: 'Director', imageUrl: '' },
  { name: 'Simon Ngulube', role: 'Director', imageUrl: '' }
];

const getInitials = (name: string): string =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('') || 'NK';

const LeadershipAvatar: React.FC<{ name: string; imageUrl?: string }> = ({ name, imageUrl }) => {
  const [failed, setFailed] = useState(false);

  if (imageUrl && !failed) {
    return (
      <img
        src={imageUrl}
        alt={name}
        onError={() => setFailed(true)}
        referrerPolicy="no-referrer"
        className="h-14 w-14 rounded-xl object-cover border border-slate-200 shrink-0"
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="h-14 w-14 rounded-xl bg-slate-900 text-cyan-400 font-bold text-base tracking-tight flex items-center justify-center shrink-0"
    >
      {getInitials(name)}
    </div>
  );
};

const AboutView: React.FC<AboutViewProps> = ({ team, gallery }) => {
  const managementData = team.length > 0 ? team : DEFAULT_LEADERSHIP;
  const googleMapsUrl = 'https://www.google.com/maps/search/?api=1&query=-13.967971,28.677111';

  return (
    <div className="max-w-6xl mx-auto space-y-16 page-enter pb-6">
      {/* 1. Editorial Header & Corporate Intro */}
      <section className="space-y-10 pt-2">
        <header className="border-b border-slate-200 pb-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-700">
              About Us
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-[1.1] [text-wrap:balance]">
              A Proudly Zambian Supply &amp; General Dealing Partner
            </h1>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 pt-1 text-xs text-slate-500 font-medium tabular-nums">
              <span>Incorporated November 24, 2022</span>
              <span aria-hidden="true">·</span>
              <span>PACRA 120220042415</span>
              <span aria-hidden="true">·</span>
              <span>ZRA TPIN 2000795009</span>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4 text-slate-600 text-base leading-relaxed">
              <p className="text-slate-800 font-medium">
                Nkaisosela Suppliers and General Dealers Ltd is a Zambian-owned private company established under the Companies Act No. 10 of 2017.
              </p>
              <p>
                From our central hub in Kapiri Mposhi, we supply quality goods, construction aggregates, spare parts, agricultural inputs, and logistics services to commercial, institutional, and individual clients across all 10 provinces.
              </p>
            </div>

            {/* Clean two-up Mission & Reach cards without nested wrappers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                <div className="flex items-center gap-2 text-slate-900">
                  <MapPin size={17} className="text-cyan-700 shrink-0" />
                  <h2 className="text-sm font-bold tracking-tight">Head Office &amp; Reach</h2>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Centrally positioned in Kapiri Mposhi, Central Province for responsive nationwide dispatch.
                </p>
              </div>
              <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                <div className="flex items-center gap-2 text-slate-900">
                  <Target size={17} className="text-cyan-700 shrink-0" />
                  <h2 className="text-sm font-bold tracking-tight">Our Mission</h2>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Give honest, practical advice and deliver dependable supply services with care.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[280px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
              <img
                src={WELCOME_TEAM_IMAGE}
                className="w-full h-full object-cover"
                alt="Nkaisosela Suppliers & General Dealers team"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Values — Clean Hairline-Divided Strip */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">
              Standards
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Our Core Values
            </h2>
          </div>
          <p className="text-sm text-slate-500">Principles that guide every client order</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 border border-slate-200 rounded-xl bg-white overflow-hidden">
          {CORE_VALUES.map((val) => (
            <div key={val.num} className="p-6 space-y-2.5">
              <span className="block text-xs font-mono font-semibold text-cyan-700 tabular-nums">
                {val.num}
              </span>
              <h3 className="text-base font-bold text-slate-900 tracking-tight">
                {val.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {val.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Leadership Team */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">
              Governance
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Leadership Team
            </h2>
          </div>
          <p className="text-sm text-slate-500">
            Hands-on directors overseeing daily procurement and logistics
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {managementData.map((member: any, i) => {
            const memberName = member.name || member.Item || 'Team Member';
            const memberRole = member.role || 'Director';
            return (
              <div
                key={`${memberName}-${i}`}
                className="flex items-center gap-4 p-5 bg-white border border-slate-200 rounded-xl"
              >
                <LeadershipAvatar name={memberName} imageUrl={member.imageUrl} />
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-slate-900 tracking-tight truncate">
                    {memberName}
                  </h3>
                  <p className="text-xs font-medium text-cyan-700 mt-0.5 truncate">
                    {memberRole}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Statutory Credentials & Head Office Map */}
      <section className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-700">
              Verification
            </p>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
              Registration &amp; Head Office
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Certified Zambian company operating in full statutory compliance.
            </p>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200 bg-white rounded-xl px-4">
            <div className="flex items-center gap-3.5 py-3.5">
              <Building2 size={18} className="text-slate-500 shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-xs text-slate-500">PACRA Registration</p>
                <p className="text-sm font-mono font-bold text-slate-900 tabular-nums">120220042415</p>
              </div>
            </div>
            <div className="flex items-center gap-3.5 py-3.5">
              <ShieldCheck size={18} className="text-slate-500 shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-xs text-slate-500">Tax Identity (ZRA TPIN)</p>
                <p className="text-sm font-mono font-bold text-slate-900 tabular-nums">2000795009</p>
              </div>
            </div>
            <div className="flex items-center gap-3.5 py-3.5">
              <MapPin size={18} className="text-slate-500 shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-xs text-slate-500">Physical Address</p>
                <p className="text-sm font-medium text-slate-900">
                  Chanika Lodge, Shop #3, Kapiri Mposhi
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
            >
              <span>Open in Google Maps</span>
              <ExternalLink size={15} />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-indigo-600 transition-colors"
            >
              <span>Contact Office</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 min-h-[300px] lg:min-h-[340px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
          <iframe
            src="https://maps.google.com/maps?q=-13.967971,28.677111&z=15&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Nkaisosela Head Office Location"
          />
        </div>
      </section>

      {/* 5. Optional Project Showcase */}
      {gallery.length > 0 && (
        <section className="space-y-6">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">
              Portfolio
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Project Showcase
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {gallery.map((project) => (
              <div
                key={project.id}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 border border-slate-200"
              >
                <img
                  src={project.imageUrl}
                  alt={project.projectName}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent p-5 flex flex-col justify-end">
                  <p className="text-xs font-semibold text-cyan-400">{project.location}</p>
                  <h3 className="text-base font-bold text-white leading-snug mt-0.5">
                    {project.projectName}
                  </h3>
                  {project.description && (
                    <p className="text-slate-200 text-xs mt-1.5 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default AboutView;
