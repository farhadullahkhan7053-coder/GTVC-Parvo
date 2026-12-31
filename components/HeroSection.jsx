import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

export default function HeroSection({ settings }) {
  return (
    <section className="bg-brand-900 text-white">
      <div className="container grid items-center gap-10 py-12 lg:grid-cols-[1fr_1fr] lg:py-20">
        <div>
          <p className="mb-5 flex items-center gap-2 text-sm font-semibold text-brand-200"><MapPin size={16}/> Paroa, Dera Ismail Khan</p>
          <h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-[3.45rem]">{settings.institute_name}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-brand-100">{settings.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/admission" className="inline-flex items-center gap-3 rounded-lg bg-gold px-5 py-3.5 font-bold text-brand-950">Admission information <ArrowRight size={18}/></Link>
            <Link href="/courses" className="rounded-lg border border-white/40 px-5 py-3.5 font-semibold hover:bg-white/10">Explore courses</Link>
          </div>
        </div>
        <figure className="overflow-hidden rounded-xl bg-white/10 ring-1 ring-white/20">
          <img src="/campus/entrance.jpg" alt="Entrance of the Government Technical And Vocational Centre(Women) Paroa" className="aspect-[4/3] w-full object-cover" fetchPriority="high"/>
          <figcaption className="px-5 py-3 text-sm font-medium text-brand-100">GTVC (Women) Paroa — campus entrance</figcaption>
        </figure>
      </div>
    </section>
  );
}
