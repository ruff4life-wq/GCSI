import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, ArrowRight, ShieldCheck } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-navy pt-24 pb-12 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-12 w-12 bg-gold text-navy rounded-2xl flex items-center justify-center shadow-lg">
                <ShieldCheck className="h-8 w-8" />
              </div>
              <span className="text-2xl font-black tracking-tighter text-white">GCSI</span>
            </div>
            <p className="text-lg text-white/60 leading-relaxed mb-10">
              Global Clinical Supervision Institute (GCSI) is the premier destination for advanced clinical training and certification. 
              We empower practitioners with evidence-based frameworks to elevate the standard of clinical care worldwide.
            </p>
            <div className="flex gap-6">
              <SocialLink icon={Linkedin} />
              <SocialLink icon={Twitter} />
              <SocialLink icon={Facebook} />
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-widest text-gold mb-8">Institute</h3>
            <ul className="space-y-4">
              <FooterLink label="About GCSI" />
              <FooterLink label="Our Faculty" />
              <FooterLink label="Accreditation" />
              <FooterLink label="Research" />
              <FooterLink label="Careers" />
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-widest text-gold mb-8">Resources</h3>
            <ul className="space-y-4">
              <FooterLink label="Course Catalog" />
              <FooterLink label="Live Cohorts" />
              <FooterLink label="Member Portal" />
              <FooterLink label="CEU Tracker" />
              <FooterLink label="Help Center" />
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-8 text-sm text-white/40">
          <div className="flex flex-wrap justify-center gap-8">
            <span>© 2026 Global Clinical Supervision Institute. All rights reserved.</span>
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          </div>
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-gold" />
              admissions@gcsi.edu
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-gold" />
              +1 (800) 555-GCSI
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ label }: { label: string }) {
  return (
    <li>
      <a href="#" className="text-white/60 hover:text-gold transition-colors font-medium">
        {label}
      </a>
    </li>
  );
}

function SocialLink({ icon: Icon }: { icon: any }) {
  return (
    <a href="#" className="h-10 w-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:bg-gold hover:text-navy hover:border-gold transition-all">
      <Icon className="h-5 w-5" />
    </a>
  );
}
