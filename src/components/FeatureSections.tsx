import { Calendar, Users, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export function TrustBar() {
  const logos = [
    { name: 'APA', label: 'American Psychological Association' },
    { name: 'NBCC', label: 'National Board for Certified Counselors' },
    { name: 'NCASPPB', label: 'North Carolina Addictions Specialist Professional Practice Board' },
    { name: 'ACA', label: 'American Counseling Association' },
  ];

  return (
    <div className="bg-white py-12 border-b border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-bold uppercase tracking-[0.2em] text-slate-400 mb-8">
          Recognized by Industry Leaders
        </p>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale transition-all hover:grayscale-0 hover:opacity-100">
          {logos.map((logo) => (
            <div key={logo.name} className="flex flex-col items-center">
              <span className="text-2xl font-black tracking-tighter text-navy">{logo.name}</span>
              <span className="text-[10px] font-bold text-slate-500 mt-1 text-center max-w-[150px] leading-tight">
                {logo.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function UpcomingTraining() {
  return (
    <section className="py-24 bg-navy relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gold/5 skew-x-12 translate-x-1/2"></div>
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="rounded-[2.5rem] bg-gold p-8 md:p-16 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1 text-sm font-bold text-white backdrop-blur-md mb-6">
              <Calendar className="h-4 w-4" />
              Live Cohort: October 2026
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
              Next Live Supervision <br />
              <span className="text-navy italic font-serif">Certification Cohort</span>
            </h2>
            <p className="mt-6 text-lg text-navy/80 font-medium">
              Join an elite group of practitioners for our 8-week intensive certification program. 
              Limited to 25 participants for maximum clinical impact.
            </p>
          </div>
          
          <div className="flex flex-col items-center gap-6 shrink-0">
            <div className="text-center">
              <div className="text-5xl font-black text-white">12</div>
              <div className="text-sm font-bold text-navy/60 uppercase tracking-widest mt-1">Spots Remaining</div>
            </div>
            <button className="rounded-2xl bg-navy px-10 py-5 text-lg font-bold text-white shadow-xl hover:bg-navy/90 transition-all flex items-center gap-3 group">
              Reserve My Spot
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ReferColleague() {
  return (
    <section className="py-24 bg-sky-soft">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-gold shadow-lg mb-8">
          <Users className="h-8 w-8" />
        </div>
        <h2 className="text-3xl font-bold text-navy sm:text-4xl">Invest in Your Network</h2>
        <p className="mt-4 text-lg text-slate-600">
          Refer a colleague to GCSI and both receive a 15% credit toward your next certification module.
        </p>
        
        <form className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3 bg-white p-4 rounded-[2rem] shadow-xl border border-white">
          <input
            type="text"
            placeholder="Your Name"
            className="rounded-xl border-slate-100 bg-slate-50 px-4 py-3 text-sm focus:border-gold focus:ring-gold"
            required
          />
          <input
            type="email"
            placeholder="Colleague's Email"
            className="rounded-xl border-slate-100 bg-slate-50 px-4 py-3 text-sm focus:border-gold focus:ring-gold"
            required
          />
          <button
            type="submit"
            className="rounded-xl bg-navy px-6 py-3 text-sm font-bold text-white hover:bg-navy/90 transition-all"
          >
            Send Invitation
          </button>
        </form>
      </div>
    </section>
  );
}
