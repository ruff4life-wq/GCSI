import Hero from '../components/Hero';
import { Catalog } from '../components/Catalog';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Award, BookOpen, ShieldCheck, Globe, Heart, Zap, BarChart3 } from 'lucide-react';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      
      {/* Stats Section - Premium Style */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            <StatItem 
              icon={Users} 
              value="2,000+" 
              label="Practitioners Trained" 
              description="Empowering clinicians across 45 countries with advanced supervision skills."
            />
            <StatItem 
              icon={BookOpen} 
              value="24+" 
              label="Specialized Modules" 
              description="Comprehensive curriculum covering ethics, multiculturalism, and clinical excellence."
            />
            <StatItem 
              icon={Award} 
              value="100%" 
              label="Accredited Content" 
              description="All modules meet the highest standards of APA, NBCC, and NCASPPB requirements."
            />
          </div>
        </div>
      </section>

      {/* Mission Section - Deep Navy & Antique Gold */}
      <section className="py-32 bg-[#1B2B44] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:40px_40px]"></div>
        </div>
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mb-24">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-[#C5A059] mb-6">Our Mission</h2>
            <p className="text-4xl md:text-5xl font-bold leading-tight tracking-tight">
              To bridge the global gap in mental health and substance use services by training and empowering a compassionate, competent workforce through elite clinical supervision and mentorship.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-32">
            <ValueCard 
              icon={Globe}
              title="Global Equity"
              description="Addressing the shortage of mental health professionals in low- and middle-income regions."
            />
            <ValueCard 
              icon={Heart}
              title="Cultural Resilience"
              description="Honoring the strength and community-based solutions of the regions we serve."
            />
            <ValueCard 
              icon={Award}
              title="Clinical Excellence"
              description="Providing the 'Gold Standard' of evidence-based training for CADC, LCAS, and CCS credentials."
            />
            <ValueCard 
              icon={Zap}
              title="Empowerment"
              description="Supporting those 'willing to answer the call' to serve their own communities."
            />
          </div>

          {/* Global Impact Infographic Block */}
          <div className="bg-white/5 border border-white/10 rounded-[3rem] p-12 backdrop-blur-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-4">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C5A059] text-[#1B2B44] mb-6">
                  <BarChart3 className="h-8 w-8" />
                </div>
                <h3 className="text-3xl font-bold mb-4">Global Impact</h3>
                <p className="text-white/60">The disparity in global mental health care is a call to action we cannot ignore.</p>
              </div>
              <div className="lg:col-span-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
                    <div className="text-5xl font-black text-[#C5A059] mb-4">&lt; 1</div>
                    <div className="text-sm font-bold uppercase tracking-widest text-white/40">Mental Health Professional</div>
                    <div className="text-xs mt-2 text-white/60">Per 10,000 in emerging regions</div>
                  </div>
                  <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
                    <div className="text-5xl font-black text-white/20 mb-4">30+</div>
                    <div className="text-sm font-bold uppercase tracking-widest text-white/40">Mental Health Professionals</div>
                    <div className="text-xs mt-2 text-white/60">Per 10,000 in developed nations</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Catalog Preview */}
      <Catalog />

      {/* Professional Testimonial - Editorial Style */}
      <section className="py-32 bg-navy text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-gold blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-sky-soft blur-[120px]"></div>
        </div>
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold text-navy shadow-lg mb-8">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-8">
                The Gold Standard in <br />
                <span className="text-gold italic font-serif">Clinical Excellence</span>
              </h2>
              <p className="text-xl text-white/60 leading-relaxed mb-12">
                "GCSI has completely transformed my approach to supervision. The depth of the curriculum and the focus on evidence-based practice is unparalleled in the industry."
              </p>
              <div className="flex items-center gap-6">
                <div className="h-16 w-16 rounded-2xl overflow-hidden border-2 border-gold/30 p-1">
                  <img 
                    src="https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=200" 
                    alt="Dr. Sarah Jenkins" 
                    className="h-full w-full object-cover rounded-xl"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <div className="text-xl font-bold">Dr. Sarah Jenkins</div>
                  <div className="text-gold font-medium">Clinical Director, Metro Health</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl border border-white/10">
                <img 
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800" 
                  alt="Clinical Supervision" 
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-gold p-8 rounded-[2rem] shadow-2xl max-w-xs hidden md:block">
                <div className="text-navy font-black text-4xl mb-2">15+</div>
                <div className="text-navy/70 font-bold uppercase tracking-widest text-xs">Years of Clinical Research</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function StatItem({ icon: Icon, value, label, description }: { icon: any, value: string, label: string, description: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex flex-col items-center text-center group"
    >
      <div className="flex h-20 w-20 items-center justify-center rounded-[2rem] bg-sky-soft text-navy mb-8 transition-all duration-500 group-hover:bg-navy group-hover:text-white group-hover:shadow-2xl group-hover:-translate-y-2">
        <Icon className="h-8 w-8" />
      </div>
      <div className="text-4xl font-black text-navy tracking-tighter mb-2">{value}</div>
      <div className="text-sm font-bold text-gold uppercase tracking-[0.2em] mb-4">{label}</div>
      <p className="text-slate-500 leading-relaxed max-w-xs">{description}</p>
    </motion.div>
  );
}

function ValueCard({ icon: Icon, title, description }: { icon: any, title: string, description: string }) {
  return (
    <div className="flex flex-col">
      <div className="h-12 w-12 rounded-xl bg-[#C5A059]/10 border border-[#C5A059]/20 flex items-center justify-center text-[#C5A059] mb-6">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-white/60 leading-relaxed text-sm">{description}</p>
    </div>
  );
}
