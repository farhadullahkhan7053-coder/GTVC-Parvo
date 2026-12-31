import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
export default function HeroSection({ settings }) {
  return <section className="relative overflow-hidden bg-brand-950 text-white">
    <div className="container grid lg:min-h-[470px] lg:grid-cols-[.92fr_1.08fr]">
      <div className="relative z-10 flex flex-col justify-center py-12 sm:py-16 lg:py-14 lg:pr-14">
        <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[.19em] text-brand-200"><span className="h-px w-8 bg-gold"/> Welcome to {settings.short_name}</p>
        <h1 className="max-w-[560px] font-serif text-[clamp(2.65rem,4.7vw,4.3rem)] leading-[1.05] tracking-[-.04em]">Practical skills.<br/> <span className="text-[#d9b56d]">Brighter futures.</span></h1>
        <p className="mt-6 max-w-md text-base leading-7 text-brand-100 sm:text-lg">{settings.tagline}. Explore technical diplomas and vocational training for women in Paroa.</p>
        <div className="mt-8 flex flex-wrap items-center gap-3"><Link href="/courses" className="inline-flex items-center gap-3 rounded-md bg-gold px-6 py-3.5 font-bold text-brand-950 hover:bg-[#dfb96d]">Explore programs <ArrowRight size={18}/></Link><Link href="/admission" className="inline-flex items-center gap-2 rounded-md border border-white/35 px-5 py-3.5 font-semibold hover:bg-white/10">How to apply <ArrowUpRight size={17}/></Link></div>
      </div>
      <figure className="relative -mx-4 mb-0 overflow-hidden sm:-mx-6 lg:mx-0 lg:-mr-[max(0px,calc((100vw-1280px)/2))] lg:min-h-[470px]">
        <img src="/campus/entrance.jpg" alt="The entrance of GTVC (Women) Paroa" className="h-auto w-full object-cover object-center lg:absolute lg:inset-0 lg:h-full" fetchPriority="high"/>
        <figcaption className="absolute bottom-5 left-5 rounded-sm bg-white/95 px-4 py-3 text-xs font-semibold text-brand-950 shadow-md">GTVC (Women) Paroa · Main campus</figcaption>
      </figure>
    </div>
  </section>;
}
