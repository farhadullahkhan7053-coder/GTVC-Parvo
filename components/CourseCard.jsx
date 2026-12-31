import Link from "next/link";
import { getCourseImage } from "@/lib/course-images";
import { ArrowRight, Clock, Monitor, Scissors, Sparkles, GraduationCap } from "lucide-react";

function getCourseIconAndGradient(title) {
  const t = title.toLowerCase();
  if (t.includes("computer") || t.includes("dit") || t.includes("information") || t.includes("typing") || t.includes("office")) {
    return {
      Icon: Monitor,
      gradient: "from-cyan-600 via-blue-700 to-brand-900"
    };
  }
  if (t.includes("fashion") || t.includes("dress") || t.includes("sewing") || t.includes("embroidery") || t.includes("designing") || t.includes("tailoring")) {
    return {
      Icon: Scissors,
      gradient: "from-pink-600 via-rose-700 to-red-900"
    };
  }
  if (t.includes("beauty") || t.includes("hair") || t.includes("art") || t.includes("exhibition") || t.includes("cosmetology")) {
    return {
      Icon: Sparkles,
      gradient: "from-purple-600 via-fuchsia-700 to-brand-900"
    };
  }
  return {
    Icon: GraduationCap,
    gradient: "from-brand-800 via-brand-900 to-slate-900"
  };
}

export default function CourseCard({ course, style }) {
  const { Icon, gradient } = getCourseIconAndGradient(course.title);
  const { src, illustrative } = getCourseImage(course);
  
  return (
    <article style={style} className="group overflow-hidden rounded-2xl bg-white shadow-soft border border-slate-100 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:border-gold/20 animate-fade-in-up">
      <div className={`relative aspect-[16/9] overflow-hidden bg-gradient-to-br ${gradient} flex items-center justify-center`}>
        {src ? <>
          <img src={src} alt={`${course.title} — ${illustrative ? "illustrative training scene" : "training facility or activity"}`} width={640} height={360} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          {illustrative && <span className="absolute bottom-2 right-2 rounded bg-black/65 px-2 py-1 text-[10px] font-medium text-white">Illustrative image</span>}
        </> : <Icon size={36} className="text-white" aria-hidden="true" />}
      </div>

      <div className="p-6">
        <div className="mb-3.5 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-brand-700">
          <span className="flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 ring-1 ring-brand-100/50">
            <Clock size={14} /> {course.duration}
          </span>
          {course.eligibility && (
            <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-600 font-bold">
              {course.eligibility}
            </span>
          )}
        </div>
        <h3 className="text-xl font-black text-brand-900 leading-snug group-hover:text-brand-700 transition-colors duration-300">
          {course.title}
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600 font-medium">
          {course.short_description}
        </p>
        <div className="mt-6 pt-4 border-t border-slate-50">
          <Link 
            href={`/courses/${course.slug}`} 
            className="inline-flex items-center gap-2 font-bold text-brand-700 hover:text-brand-900 group/link text-sm transition-all"
          >
            View Details 
            <ArrowRight size={16} className="transition-transform duration-300 group-hover/link:translate-x-1.5 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}

