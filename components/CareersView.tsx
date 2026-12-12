
import React from 'react';
import { ArrowRight, FileText } from 'lucide-react';
import { JobPosition } from '../types';

interface CareersViewProps {
  jobs: JobPosition[];
}

const CareersView: React.FC<CareersViewProps> = ({ jobs }) => {
  return (
    <div className="space-y-12 sm:space-y-16 page-enter w-full overflow-x-hidden pb-14">
      <section className="text-center max-w-3xl mx-auto space-y-4 pt-4 px-4">
        <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">Careers</p>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 leading-tight tracking-tight uppercase">
          Work With <span className="text-indigo-600">Our Team</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-500 font-medium leading-relaxed max-w-xl mx-auto">
          See open positions at Nkaisosela General Dealers Limited or send us your CV.
        </p>
      </section>

      <section className="space-y-6 px-4 max-w-5xl mx-auto">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Current Openings</h2>
        </div>
        <div className="space-y-4 w-full">
          {jobs.map((pos) => (
            <div key={pos.id} className="p-6 sm:p-7 bg-white border border-slate-100 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-5 hover:shadow-md transition-all w-full">
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap gap-2 text-xs font-semibold text-indigo-600">
                  <span>{pos.department}</span>
                  <span className="text-slate-300">•</span>
                  <span className="text-slate-500">{pos.type}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-tight">{pos.title}</h3>
                <p className="text-slate-500 text-sm font-medium leading-relaxed line-clamp-2">{pos.desc}</p>
              </div>
              <button className="w-full md:w-auto px-5 py-3 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-indigo-600 transition-all flex items-center justify-center gap-2 shrink-0">
                Apply Now <ArrowRight size={15} />
              </button>
            </div>
          ))}
          {jobs.length === 0 && (
            <div className="py-12 text-center text-slate-400 text-sm font-medium px-4">
              No open roles right now. Please check back soon or send a general application below.
            </div>
          )}
        </div>
      </section>

      <section className="max-w-3xl mx-auto bg-slate-900 rounded-3xl p-7 sm:p-10 text-white relative overflow-hidden w-full">
        <div className="relative z-10 space-y-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight uppercase">Send Your CV</h2>
          <form className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left w-full">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-indigo-300 ml-1">Full Name</label>
              <input type="text" placeholder="Your Name" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl outline-none focus:bg-white/10 transition-all text-sm" />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-indigo-300 ml-1">Email Address</label>
              <input type="email" placeholder="email@example.com" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl outline-none focus:bg-white/10 transition-all text-sm" />
            </div>
            <div className="sm:col-span-2 space-y-4">
               <div className="flex flex-col items-center justify-center border-2 border-dashed border-white/15 rounded-2xl py-8 hover:border-indigo-400/50 transition-all cursor-pointer bg-white/5">
                 <FileText size={26} className="text-indigo-400 mb-2" />
                 <p className="text-xs font-semibold text-slate-300">Upload CV (PDF)</p>
               </div>
               <button type="button" className="w-full py-3.5 bg-indigo-600 text-white rounded-xl font-bold text-xs uppercase tracking-wider shadow-lg hover:bg-indigo-700 active:scale-95 transition-all">
                 Submit Application
               </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default CareersView;
