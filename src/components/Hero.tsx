import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy py-24 sm:py-32">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 h-full w-full bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:40px_40px]"></div>
      </div>
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-gold/10 px-4 py-1.5 text-sm font-bold text-gold border border-gold/20">
              <ShieldCheck className="h-4 w-4" />
              The Gold Standard in Supervision
            </div>
            <h1 className="mt-8 text-5xl font-bold tracking-tight text-white sm:text-7xl leading-[1.1]">
              Global Clinical <br />
              <span className="text-gold font-serif italic">Supervision</span> Institute
            </h1>
            <p className="mt-8 text-xl leading-8 text-slate-300 max-w-xl">
              Advancing the art and science of clinical supervision through evidence-based training, 
              global certification, and expert-led mentorship.
            </p>
            <div className="mt-12 flex flex-col sm:flex-row items-center gap-6">
              <Link
                to="/catalog"
                className="w-full sm:w-auto rounded-xl bg-gold px-8 py-4 text-base font-bold text-white shadow-lg shadow-gold/20 hover:bg-gold-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold transition-all flex items-center justify-center gap-2"
              >
                View Training Catalog
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link to="/about" className="text-base font-bold leading-6 text-white hover:text-gold transition-colors">
                Our Methodology <span aria-hidden="true">→</span>
              </Link>
            </div>
            
            <div className="mt-12 flex flex-wrap gap-x-10 gap-y-4">
              {['Board Certified', 'Global Network', 'CEU Accredited'].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm font-medium text-slate-400">
                  <CheckCircle2 className="h-4 w-4 text-gold" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-slate-800 shadow-2xl border-8 border-white/5">
              <img
                src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=1000"
                alt="Elite clinical training"
                className="h-full w-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Floating stats card */}
            <div className="absolute -bottom-10 -left-10 hidden sm:block rounded-3xl bg-white p-8 shadow-2xl border border-slate-100">
              <div className="text-4xl font-bold text-navy">15k+</div>
              <div className="text-sm font-bold text-slate-500 uppercase tracking-widest mt-1">Supervisors Certified</div>
            </div>
            
            {/* Decorative gold ring */}
            <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full border-[16px] border-gold/10 -z-10 animate-pulse"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
