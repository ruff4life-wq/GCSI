import { Catalog as CatalogComponent } from '../components/Catalog';

export default function Catalog() {
  return (
    <div className="min-h-screen bg-sky-soft pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h1 className="text-5xl font-bold text-navy tracking-tight leading-tight">
            Advanced Clinical <br />
            <span className="text-gold italic font-serif">Training Modules</span>
          </h1>
          <p className="mt-6 text-xl text-slate-600 max-w-3xl leading-relaxed">
            Our comprehensive curriculum is designed to elevate your clinical supervision practice 
            to the gold standard of professional excellence.
          </p>
        </div>
        
        <div className="bg-white rounded-[3rem] shadow-2xl border border-white overflow-hidden p-8 md:p-16">
          <CatalogComponent />
        </div>
      </div>
    </div>
  );
}
