import Link from 'next/link';
import { ArrowRight, Clock, GraduationCap } from 'lucide-react';
import { getCourseImage } from '@/lib/course-images';
export default function CourseCard({course}) {
  const {src,illustrative}=getCourseImage(course);
  return <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-soft">
    <Link href={`/courses/${course.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-brand-100" aria-label={`View ${course.title}`}>
      {src?<img src={src} alt={`${course.title} — ${illustrative?'illustrative training scene':'training facility or activity'}`} loading="lazy" decoding="async" width={480} height={358} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"/>:<div className="grid h-full place-items-center text-brand-800"><GraduationCap size={40}/></div>}
      {illustrative&&<span className="absolute bottom-2 right-2 rounded-sm bg-black/70 px-2 py-1 text-[10px] text-white">Illustrative image</span>}
    </Link>
    <div className="flex flex-1 flex-col p-5 sm:p-6">
      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-brand-700"><Clock size={14}/>{course.duration}</p>
      <h3 className="mt-3 text-xl font-bold leading-[1.3] text-brand-950"><Link href={`/courses/${course.slug}`} className="hover:text-brand-600">{course.title}</Link></h3>
      <p className="mt-3 flex items-start gap-2 text-[13px] leading-5 text-slate-600"><GraduationCap size={16} className="mt-0.5 shrink-0 text-brand-600"/>{course.eligibility}</p>
      <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{course.short_description}</p>
      <div className="mt-auto pt-6"><Link href={`/courses/${course.slug}`} className="flex items-center justify-between gap-2 border-t border-brand-100 pt-4 text-sm font-bold text-brand-700 hover:text-brand-950">Program details <ArrowRight size={17}/></Link></div>
    </div>
  </article>;
}
