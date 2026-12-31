import Link from "next/link";
import { ArrowRight, BookOpen, Phone } from "lucide-react";

export default function HeroSection({ settings }) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-900 text-white min-h-[650px] flex items-center">
      {/* Sleek radial-linear gradient background matching brand colors */}
      <div className="absolute inset-0 -z-10 overflow-hidden bg-brand-950">
        {/* Blue-Yellow gradient overlay matching user's image */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(234,179,8,0.4)_0%,rgba(6,182,212,0.25)_45%,rgba(13,42,92,0.85)_75%,rgba(7,18,42,0.95)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(234,179,8,0.25)_0%,rgba(6,182,212,0.15)_45%,transparent_80%)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070d1e] via-[#0b1a3e]/95 to-[#0b1a3e]/30" />
      </div>
      
      {/* Decorative Wave SVG Ribbon (Abstract background website waves) */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden select-none">
        <svg className="absolute w-[110%] h-[120%] top-[-10%] left-[-5%] opacity-35 mix-blend-screen" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 700" preserveAspectRatio="none">
          {[...Array(15)].map((_, i) => {
            const offset = i * 15;
            const strokeColor = i % 3 === 0 ? "rgba(6, 182, 212, 0.45)" : i % 3 === 1 ? "rgba(255, 255, 255, 0.25)" : "rgba(234, 179, 8, 0.2)";
            return (
              <path
                key={i}
                d={`M -100 ${300 + offset} C ${350 + offset} ${100 + offset}, ${720 - offset} ${550 - offset}, ${1080 + offset} C 1200 400, 1380 200, 1600 ${250 + offset}`}
                fill="none"
                stroke={strokeColor}
                strokeWidth={i % 2 === 0 ? "1.8" : "1.2"}
              />
            );
          })}
        </svg>
      </div>

      <div className="container grid content-center gap-12 py-20 lg:grid-cols-[1.1fr_.9fr] w-full">
        <div className="flex flex-col justify-center space-y-6">
          <div className="animate-fade-in-down">
            <p className="inline-flex rounded-full bg-gold/90 backdrop-blur-sm px-4 py-1.5 text-xs font-black uppercase tracking-widest text-brand-950 ring-1 ring-gold/30">
              {settings.short_name}
            </p>
          </div>
          
          <h1 className="max-w-4xl text-4xl font-black leading-[1.15] md:text-6xl text-white tracking-tight animate-slide-in-left">
            {settings.institute_name}
          </h1>
          
          <p className="max-w-2xl text-lg md:text-xl leading-relaxed text-brand-50/90 font-medium animate-fade-in-up [animation-delay:0.3s]">
            {settings.tagline}
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4 animate-fade-in-up [animation-delay:0.5s]">
            <Link 
              href="/courses" 
              className="inline-flex items-center gap-2.5 rounded-lg bg-white px-6 py-3.5 font-bold text-brand-900 shadow-lg shadow-black/10 transition-all duration-300 hover:bg-brand-50 hover:scale-105 active:scale-95"
            >
              <BookOpen size={18} /> View Courses
            </Link>
            <Link 
              href="/admission" 
              className="group inline-flex items-center gap-2.5 rounded-lg bg-gold px-6 py-3.5 font-bold text-brand-900 shadow-lg shadow-gold/20 transition-all duration-300 hover:bg-yellow-400 hover:scale-105 active:scale-95"
            >
              Apply Now 
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link 
              href="/contact" 
              className="inline-flex items-center gap-2.5 rounded-lg border border-white/30 bg-white/5 backdrop-blur-sm px-6 py-3.5 font-bold text-white transition-all duration-300 hover:bg-white/10 hover:border-white/50 hover:scale-105 active:scale-95"
            >
              <Phone size={18} /> Contact Us
            </Link>
          </div>
        </div>
        
        {/* Right side glassmorphic stats cards & Campus Image */}
        <div className="block w-full max-w-md mx-auto lg:max-w-none mt-10 lg:mt-0 self-center animate-slide-in-right [animation-delay:0.2s]">
          <div className="relative p-4 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md shadow-2xl flex flex-col gap-5">
            <div className="absolute -top-4 -left-4 w-12 h-12 bg-gold/30 rounded-full blur-xl animate-pulse pointer-events-none" />
            <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-brand-500/20 rounded-full blur-2xl animate-pulse pointer-events-none" />
            
            {/* College Entrance Image */}
            <div className="relative overflow-hidden rounded-2xl aspect-[4/3] w-full border border-white/10 shadow-inner group">
              <img 
                src="/uploads/college_gate.jpg" 
                alt="Government Technical & Vocational Centre (Women) Parova" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-white font-extrabold text-xs">GTVC (W) Parova Campus Entrance</p>
              </div>
            </div>
            
            <div className="px-1">
              <h3 className="text-gold font-bold uppercase tracking-wider text-[11px] mb-3">Key Highlights</h3>
              <div className="grid grid-cols-2 gap-4 relative z-10">
                {[
                  { title: "Technical Education", desc: "Aligned with NAVTTC" },
                  { title: "Practical Labs", desc: "Hands-on experience" },
                  { title: "Women Empowerment", desc: "Skill excellence" },
                  { title: "Career Skills", desc: "100% Job readiness" }
                ].map((item, idx) => (
                  <div 
                    key={item.title} 
                    className="group rounded-xl bg-white/95 p-4 text-brand-950 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:bg-white"
                    style={{ animationDelay: `${(idx + 1) * 0.1}s` }}
                  >
                    <p className="font-extrabold text-[13px] text-brand-900 group-hover:text-brand-700 transition-colors leading-tight">{item.title}</p>
                    <p className="text-[10px] text-slate-500 mt-1 font-semibold leading-normal">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
