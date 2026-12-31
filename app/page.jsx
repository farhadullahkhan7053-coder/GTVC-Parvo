import Link from "next/link";
import { 
  Award, 
  BookOpen, 
  CheckCircle2, 
  GraduationCap, 
  HeartHandshake, 
  ShieldCheck, 
  UsersRound, 
  Wrench,
  Phone,
  Mail,
  MapPin,
  ArrowRight
} from "lucide-react";
import HeroSection from "@/components/HeroSection";
import CourseCard from "@/components/CourseCard";
import AnnouncementCard from "@/components/AnnouncementCard";
import GalleryGrid from "@/components/GalleryGrid";
import StatsCard from "@/components/StatsCard";
import { getPublicAnnouncements, getPublicCourses, getPublicGallery, getSettings, getStats } from "@/lib/content";

export default async function HomePage() {
  const [settings, announcements, courses, gallery, stats] = await Promise.all([
    getSettings(),
    getPublicAnnouncements(3),
    getPublicCourses(6),
    getPublicGallery(6),
    getStats()
  ]);
  
  const latest = announcements[0];
  
  return (
    <>
      {/* Dynamic Announcement Ticker */}
      <div className="bg-gold py-2.5 text-center text-sm font-black text-brand-950 uppercase tracking-widest relative overflow-hidden shadow-md z-10">
        <div className="inline-flex items-center gap-2 animate-[pulse_2s_infinite]">
          <span className="w-2 h-2 rounded-full bg-brand-900" />
          {latest ? latest.title : "Admissions and institute updates will appear here."}
        </div>
      </div>
      
      <HeroSection settings={settings} />
      
      {/* About Section */}
      <section className="section bg-white overflow-hidden">
        <div className="container grid items-center gap-12 lg:grid-cols-2">
          <div className="animate-slide-in-left">
            <p className="font-extrabold text-gold uppercase tracking-wider text-xs">About Institute</p>
            <h2 className="section-title mt-3 text-brand-950 font-black tracking-tight leading-[1.15]">A professional learning space for women in Parova</h2>
            <p className="mt-6 leading-relaxed text-slate-600 font-medium text-base">{settings.institute_name} provides technical and vocational education designed around practical skills, confidence, discipline, and employability. The institute supports women in building career-ready expertise through labs, workshops, and trained instructors.</p>
            <Link href="/about" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-brand-700 px-6 py-3.5 font-bold text-white shadow-md shadow-brand-700/15 transition-all duration-300 hover:bg-brand-800 hover:scale-105 active:scale-95">Learn More</Link>
          </div>
          <div className="relative min-h-[420px] rounded-2xl bg-gradient-to-br from-brand-900 via-brand-850 to-brand-950 p-8 text-white shadow-2xl flex flex-col justify-between overflow-hidden animate-slide-in-right">
            <div className="absolute -right-16 -top-16 w-48 h-48 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -left-16 -bottom-16 w-48 h-48 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
            <div>
              <p className="font-extrabold text-gold uppercase tracking-wider text-xs">Excellence in Skills</p>
              <h3 className="text-3xl font-black mt-4 leading-tight">Empowering Women, Shaping Futures</h3>
              <p className="mt-4 text-slate-350 text-sm leading-relaxed">Through high-quality technical education, specialized workshops, and dedicated instructors, we help our students achieve financial independence and professional confidence.</p>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-white/10">
              <div>
                <p className="text-2xl font-black text-gold">100%</p>
                <p className="text-xs text-slate-400 font-bold mt-1 uppercase tracking-wide">Practical Training</p>
              </div>
              <div>
                <p className="text-2xl font-black text-gold">NAVTTC</p>
                <p className="text-xs text-slate-400 font-bold mt-1 uppercase tracking-wide">Accredited</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Mission / Vision / Objectives */}
      <section className="section bg-slate-50/50">
        <div className="container grid gap-6 md:grid-cols-3">
          {[["Mission", settings.mission, Award], ["Vision", settings.vision, GraduationCap], ["Objectives", settings.objectives, CheckCircle2]].map(([title, text, Icon], idx) => (
            <div 
              key={title} 
              style={{ animationDelay: `${(idx + 1) * 0.15}s` }}
              className="rounded-2xl bg-white p-8 shadow-soft border border-slate-100/60 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:border-gold/20 animate-fade-in-up"
            >
              <div className="inline-flex rounded-xl bg-brand-50 p-4 text-brand-700 ring-1 ring-brand-100/50">
                <Icon size={28} className="stroke-[2.5]" />
              </div>
              <h3 className="mt-6 text-2xl font-black text-brand-950 tracking-tight">{title}</h3>
              <p className="mt-4 leading-relaxed text-slate-600 font-medium text-sm">{text}</p>
            </div>
          ))}
        </div>
      </section>
      
      {/* Courses / Trades */}
      <section className="section bg-white">
        <div className="container">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-extrabold text-gold uppercase tracking-wider text-xs">Courses / Trades</p>
              <h2 className="section-title mt-3 text-brand-950 font-black tracking-tight leading-none">Career-oriented vocational programs</h2>
            </div>
            <Link href="/courses" className="font-extrabold text-brand-700 hover:text-brand-900 hover:translate-x-1 transition-all flex items-center gap-1.5 text-sm group">
              View all courses <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course, idx) => (
              <CourseCard 
                key={course.id} 
                course={course} 
                style={{ animationDelay: `${(idx + 1) * 0.15}s` }}
              />
            ))}
          </div>
        </div>
      </section>
      
      {/* Admission Advertisement Section */}
      <section className="section bg-slate-50/50 overflow-hidden">
        <div className="container grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="animate-slide-in-left">
            <p className="font-extrabold text-gold uppercase tracking-wider text-xs">Admissions Open</p>
            <h2 className="section-title mt-3 text-brand-950 font-black tracking-tight leading-[1.15]">Join {settings.institute_name}</h2>
            <p className="mt-6 leading-relaxed text-slate-600 font-medium text-base">
              Applications are invited for DAE (Computer & Fashion Designing), DIT, and various vocational short courses. Hostel accommodations and daycare facilities are available for students.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link 
                href="/admission" 
                className="inline-flex items-center gap-2 rounded-lg bg-brand-700 px-6 py-3.5 font-bold text-white shadow-md shadow-brand-700/15 transition-all duration-300 hover:bg-brand-800 hover:scale-105 active:scale-95"
              >
                Admission Details <ArrowRight size={18} />
              </Link>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200/80 bg-white p-8 shadow-soft animate-slide-in-right">
            <h3 className="text-xl font-black text-brand-950 tracking-tight">Admission Checklist</h3>
            <p className="text-xs text-slate-400 font-bold mt-1 uppercase tracking-wider">Please prepare the following documents:</p>
            <div className="mt-6 space-y-4 text-sm text-slate-600 font-semibold">
              {[
                "Attested copy of Matriculation Marksheet/Certificate",
                "Attested copy of Candidate CNIC or Form-B",
                "Attested copy of Father/Guardian CNIC",
                "4 passport-sized photographs (Blue background)",
                "Domicile Certificate (KP / D.I. Khan)"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-black text-brand-800 border border-brand-100/50">
                    {i + 1}
                  </span>
                  <p className="leading-relaxed mt-0.5">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section with Glassmorphism */}
      <section className="section bg-brand-900 relative overflow-hidden py-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.35),transparent_70%)] pointer-events-none" />
        <div className="container grid gap-6 sm:grid-cols-2 lg:grid-cols-4 relative z-10">
          <StatsCard label="Total Students" value={stats.students} style={{ animationDelay: "0.1s" }} />
          <StatsCard label="Total Staff" value={stats.staff} style={{ animationDelay: "0.2s" }} />
          <StatsCard label="Total Courses" value={stats.courses} style={{ animationDelay: "0.3s" }} />
          <StatsCard label="Alumni" value={stats.alumni} style={{ animationDelay: "0.4s" }} />
        </div>
      </section>
      
      {/* Principal Message Section */}
      <section className="section bg-white overflow-hidden">
        <div className="container max-w-4xl mx-auto">
          <div className="rounded-3xl bg-brand-900 p-10 md:p-12 text-white shadow-2xl relative overflow-hidden animate-fade-in-up">
            <div className="absolute -top-16 -right-16 w-48 h-48 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-brand-500/15 rounded-full blur-3xl pointer-events-none" />
            <div className="text-center">
              <p className="font-extrabold text-gold uppercase tracking-wider text-xs">Principal Message</p>
              <span className="block mt-6 text-gold opacity-30 text-6xl font-serif leading-none">“</span>
              <p className="mt-2 text-xl md:text-2xl leading-relaxed text-brand-50/95 font-medium italic">
                "{settings.principal_message}"
              </p>
              <span className="block text-gold opacity-30 text-6xl font-serif leading-none -mt-4">”</span>
              <div className="mt-8 pt-8 border-t border-white/10 max-w-md mx-auto">
                <span className="font-black text-white text-lg">Principal</span>
                <span className="block text-sm text-brand-200 mt-1 font-semibold">{settings.institute_name}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Gallery Section */}
      <section className="section bg-slate-50/50">
        <div className="container">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-extrabold text-gold uppercase tracking-wider text-xs">Gallery</p>
              <h2 className="section-title mt-3 text-brand-950 font-black tracking-tight leading-none">Latest institute activities</h2>
            </div>
            <Link href="/gallery" className="font-extrabold text-brand-700 hover:text-brand-900 hover:translate-x-1 transition-all flex items-center gap-1.5 text-sm group">
              View Gallery <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <GalleryGrid images={gallery} />
        </div>
      </section>
      
      {/* Features Grid */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
            <p className="font-extrabold text-gold uppercase tracking-wider text-xs">Features</p>
            <h2 className="section-title mt-3 text-brand-950 font-black tracking-tight">Why Choose GTVC (G) Parova</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              ["Skilled instructors", UsersRound], 
              ["Practical training", Wrench], 
              ["Women-focused education", HeartHandshake], 
              ["Career-oriented courses", BookOpen], 
              ["Safe environment", ShieldCheck], 
              ["Modern labs and workshops", GraduationCap]
            ].map(([label, Icon], idx) => (
              <div 
                key={label} 
                style={{ animationDelay: `${(idx + 1) * 0.1}s` }}
                className="flex items-center gap-4 rounded-2xl bg-brand-50/50 p-6 font-bold text-brand-900 border border-brand-100/30 transition-all duration-300 hover:scale-105 hover:bg-brand-50 hover:shadow-md animate-fade-in-up"
              >
                <div className="rounded-xl bg-brand-700 p-3 text-white">
                  <Icon size={20} className="stroke-[2.5]" />
                </div> 
                <span className="text-base tracking-tight font-extrabold">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Contact Section */}
      <section className="section bg-slate-50/50 overflow-hidden">
        <div className="container grid gap-10 lg:grid-cols-2 items-center">
          <div className="animate-slide-in-left">
            <p className="font-extrabold text-gold uppercase tracking-wider text-xs">Contact</p>
            <h2 className="section-title mt-3 text-brand-950 font-black tracking-tight leading-tight">Visit or contact the institute office</h2>
            <div className="mt-8 grid gap-4 text-slate-700 font-medium">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-brand-50 p-2.5 text-brand-700"><Phone size={18} /></div>
                <span className="font-extrabold">{settings.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-brand-50 p-2.5 text-brand-700"><Mail size={18} /></div>
                <span className="font-extrabold">{settings.email}</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="rounded-full bg-brand-50 p-2.5 text-brand-700 mt-0.5"><MapPin size={18} /></div>
                <span className="font-extrabold leading-relaxed">{settings.address}</span>
              </div>
            </div>
            <Link href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-brand-700 px-6 py-3.5 font-bold text-white shadow-md shadow-brand-700/15 transition-all duration-300 hover:bg-brand-800 hover:scale-105 active:scale-95">Get In Touch</Link>
          </div>
          <div style={{ height: '360px' }} className="w-full rounded-2xl overflow-hidden shadow-soft border border-slate-100 animate-slide-in-right">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3393.0!2d70.9016!3d31.8314!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x393b7f0000000001%3A0x1!2sGovt.+Polytechnic+Institute+for+Women+D.I.+Khan!5e0!3m2!1sen!2spk!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="GTVC (G) Parova Location"
            />
          </div>
        </div>
      </section>
    </>
  );
}
