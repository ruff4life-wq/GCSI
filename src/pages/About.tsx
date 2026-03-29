import { motion } from 'motion/react';
import { ShieldCheck, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { ReferColleague } from '../components/FeatureSections';
import founderPhoto from '../Founder-Photo.jpeg';

export default function About() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-[50%] h-[50%] rounded-full bg-gold blur-[120px]"></div>
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
            Our Story & <br />
            <span className="text-gold italic font-serif">Global Mission</span>
          </h1>
          <p className="text-xl text-white/60 max-w-2xl leading-relaxed">
            Bridging the gap in global mental health through elite clinical supervision and a commitment to cultural resilience.
          </p>
        </div>
      </section>

      {/* Meet the Founder Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
                <img 
                  src={founderPhoto} 
                  alt="Dr. Garraway" 
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-gold p-8 rounded-[2rem] shadow-2xl max-w-[280px] hidden md:block">
                <p className="text-navy font-serif italic text-lg leading-relaxed">
                  "This work is more than a profession—it is a mission to ensure that no community is left without the support it deserves."
                </p>
                <div className="mt-4 pt-4 border-t border-navy/10">
                  <div className="font-bold text-navy">Dr. Garraway</div>
                  <div className="text-navy/60 text-xs font-bold uppercase tracking-widest">Founder, GCSI</div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-gold mb-6">Meet the Founder</h2>
              <h3 className="text-4xl font-bold text-navy tracking-tight mb-8 leading-tight">
                From the Caribbean to the <br />
                <span className="italic font-serif">Global Stage</span>
              </h3>
              <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
                <p>
                  Dr. Garraway's journey began in the vibrant landscapes of the Caribbean—a region defined by its rich culture and profound resilience. It was here that the seeds of a global mission were first planted.
                </p>
                <p>
                  Witnessing firsthand the strength of community-based solutions, Dr. Garraway also identified a critical, systemic gap: the severe shortage of specialized mental health and substance use counseling in emerging regions.
                </p>
                <p>
                  This realization sparked a transition from local practice to global advocacy. Dr. Garraway envisioned an institute that wouldn't just provide training, but would empower local practitioners to become leaders in their own communities.
                </p>
                <p>
                  Today, the Global Clinical Supervision Institute stands as a testament to that vision, providing the "Gold Standard" of clinical excellence to those willing to answer the call, regardless of where they are in the world.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Refer a Friend Section */}
      <ReferColleague />

      {/* Streamlined Contact Section */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="bg-navy rounded-[3rem] shadow-xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-12 lg:p-20 text-white">
                <h2 className="text-3xl font-bold mb-8">Get in Touch</h2>
                <div className="space-y-8">
                  <ContactItem 
                    icon={Mail}
                    label="Email Us"
                    value="admissions@gcsi.edu"
                  />
                  <ContactItem 
                    icon={Phone}
                    label="Call Us"
                    value="+1 (800) 555-GCSI"
                  />
                  <ContactItem 
                    icon={MapPin}
                    label="Visit Us"
                    value="Global Headquarters, New York, NY"
                  />
                </div>
              </div>
              <div className="p-12 lg:p-20 bg-white/5 backdrop-blur-sm">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input type="text" placeholder="Full Name" className="w-full rounded-xl border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-gold focus:ring-gold" />
                    <input type="email" placeholder="Email Address" className="w-full rounded-xl border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-gold focus:ring-gold" />
                  </div>
                  <input type="text" placeholder="Subject" className="w-full rounded-xl border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-gold focus:ring-gold" />
                  <textarea placeholder="Your Message" rows={4} className="w-full rounded-xl border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-gold focus:ring-gold"></textarea>
                  <button className="w-full rounded-xl bg-gold py-4 text-navy font-bold hover:bg-gold/90 transition-all flex items-center justify-center gap-2">
                    Send Message
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ContactItem({ icon: Icon, label, value }: { icon: any, label: string, value: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="h-10 w-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gold">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="text-xs font-bold uppercase tracking-widest text-white/40 mb-1">{label}</div>
        <div className="text-lg">{value}</div>
      </div>
    </div>
  );
}
