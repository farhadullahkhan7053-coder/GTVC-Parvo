import { getSettings } from "@/lib/institute-settings";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock, GraduationCap, Briefcase, Award, CheckCircle } from "lucide-react";
import CourseCard from "@/components/CourseCard";
import { getCourseImage } from "@/lib/course-images";
import { getCourseBySlug, getPublicCourses } from "@/lib/content";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const [course, settings] = await Promise.all([
    getCourseBySlug(slug),
    getSettings()
  ]);
  return { 
    title: course 
      ? `${course.title} | Courses | ${settings.short_name}` 
      : `Course Details | ${settings.short_name}` 
  };
}

export default async function CourseDetailsPage({ params }) {
  const { slug } = await params;
  const [course, settings] = await Promise.all([getCourseBySlug(slug), getSettings()]);
  if (!course) notFound();
  const { src, illustrative } = getCourseImage(course);
  
  const related = (await getPublicCourses(4))
    .filter((item) => item.slug !== course.slug)
    .slice(0, 3);
    
  return (
    <section className="section bg-white min-h-[70vh]">
      <div className="container">
        {/* Main Grid */}
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-start">
          <div className="animate-slide-in-left">
            <p className="font-extrabold text-gold uppercase tracking-wider text-xs">Course Profile</p>
            <h1 className="section-title mt-3 text-brand-950 font-black tracking-tight leading-tight">{course.title}</h1>
            
            {/* Quick Stats */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-3.5 rounded-2xl bg-brand-50/50 p-5 border border-brand-100/30">
                <div className="rounded-xl bg-brand-700 p-3 text-white">
                  <Clock size={20} className="stroke-[2.5]" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-extrabold uppercase tracking-wider">Duration</p>
                  <p className="font-extrabold text-brand-950 text-base mt-0.5">{course.duration}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3.5 rounded-2xl bg-brand-50/50 p-5 border border-brand-100/30">
                <div className="rounded-xl bg-brand-700 p-3 text-white">
                  <GraduationCap size={20} className="stroke-[2.5]" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-extrabold uppercase tracking-wider">Eligibility</p>
                  <p className="font-extrabold text-brand-950 text-base mt-0.5">{course.eligibility}</p>
                </div>
              </div>
            </div>
            
            {/* Full Description */}
            <h2 className="mt-10 text-2xl font-black text-brand-950 tracking-tight flex items-center gap-2">
              Overview
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600 font-medium text-base">
              {course.full_description}
            </p>
            
            {/* Skills & Learning Outcomes */}
            <h2 className="mt-10 text-2xl font-black text-brand-950 tracking-tight flex items-center gap-2">
              Skills & Outcomes
            </h2>
            <div className="mt-4 bg-slate-50/50 rounded-2xl border border-slate-100 p-6">
              <ul className="grid gap-3 text-sm text-slate-600 font-semibold">
                {course.skills?.split(",").map((skill, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <CheckCircle size={16} className="text-brand-700 mt-0.5 shrink-0 stroke-[2.5]" />
                    <span className="leading-relaxed">{skill.trim()}</span>
                  </li>
                )) || <p className="text-slate-500 font-medium">Outcomes will be updated.</p>}
              </ul>
            </div>
            
            {/* Career Opportunities */}
            <h2 className="mt-10 text-2xl font-black text-brand-950 tracking-tight flex items-center gap-2">
              <Briefcase size={22} className="text-brand-700 stroke-[2.5]" /> Career Opportunities
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600 font-medium text-base">
              {course.career_opportunities}
            </p>
            
            <Link 
              href="/admission" 
              className="mt-10 inline-flex items-center gap-2 rounded-lg bg-gold px-7 py-4 font-black text-brand-950 shadow-lg shadow-gold/20 transition-all duration-300 hover:bg-yellow-400 hover:scale-105 active:scale-95"
            >
              Apply for Admission <ArrowRight size={18} />
            </Link>
          </div>
          
          <aside className="space-y-6">
            {src && <figure className="overflow-hidden rounded-2xl border border-brand-100 bg-slate-50 shadow-soft">
              <img src={src} alt={`${course.title} — ${illustrative ? "illustrative training scene" : "training facility or activity"}`} width={640} height={480} className="aspect-[4/3] w-full object-cover" />
              {illustrative && <figcaption className="px-4 py-2 text-xs text-slate-500">Illustrative image of vocational training in Pakistan.</figcaption>}
            </figure>}
          {/* Right side registration card */}
          <div className="rounded-2xl border border-brand-100 bg-brand-900 p-8 text-white shadow-2xl relative overflow-hidden min-h-[400px] flex flex-col justify-between animate-slide-in-right">
            <div className="absolute -right-10 -top-10 w-36 h-36 bg-gold/15 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -left-10 -bottom-10 w-36 h-36 bg-brand-500/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="relative z-10">
              <span className="inline-flex rounded-full bg-gold px-3.5 py-1 text-xs font-black uppercase tracking-wider text-brand-950">
                Course Registration
              </span>
              <h3 className="text-2xl font-black mt-5 tracking-tight text-white leading-tight">Ready to enroll?</h3>
              <p className="mt-4 text-slate-300 text-sm leading-relaxed">
                Contact our admission desk to pick up an application form, visit our workshops, or check hostel eligibility.
              </p>
              
              <div className="mt-8 space-y-4 text-sm font-semibold">
                <div className="flex items-center gap-3">
                  <span className="text-gold text-lg">📞</span>
                  <span>{settings.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-gold text-lg">✉️</span>
                  <span>{settings.email}</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-gold text-lg mt-0.5">📍</span>
                  <span className="leading-relaxed text-xs">{settings.address}</span>
                </div>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-white/10 relative z-10 flex flex-col sm:flex-row gap-3">
              <Link 
                href="/admission" 
                className="flex-1 text-center rounded-lg bg-gold px-5 py-3 font-black text-brand-950 transition-all hover:bg-yellow-400 hover:scale-105 active:scale-95 text-sm"
              >
                Admission Process
              </Link>
              <Link 
                href="/contact" 
                className="flex-1 text-center rounded-lg border border-white/30 bg-white/5 backdrop-blur-sm px-5 py-3 font-bold text-white transition-all hover:bg-white/10 hover:scale-105 active:scale-95 text-sm"
              >
                Send Message
              </Link>
            </div>
          </div>
          </aside>
        </div>
        
        {/* Related Courses */}
        {related.length > 0 && (
          <div className="mt-20 pt-10 border-t border-slate-100">
            <h2 className="text-3xl font-black text-brand-950 tracking-tight animate-fade-in-down">Related Programs</h2>
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {related.map((item, idx) => (
                <CourseCard 
                  key={item.id} 
                  course={item} 
                  style={{ animationDelay: `${(idx + 1) * 0.15}s` }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

