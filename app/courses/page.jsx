import CourseCard from '@/components/CourseCard';
import { getPublicCourses } from '@/lib/content';
import Link from 'next/link';
import { ArrowRight, GraduationCap, Monitor, Wrench } from 'lucide-react';
export const metadata={title:'Programs | GTVC (Women) Paroa'};
export default async function CoursesPage(){
  const courses=await getPublicCourses(50);
  const dae=courses.filter(c=>/^dae-/i.test(c.slug));
  const dit=courses.filter(c=>/\bdit\b/i.test(c.slug)||/diploma in information technology/i.test(c.title));
  const vocational=courses.filter(c=>!dae.includes(c)&&!dit.includes(c));
  const diploma=[...dae,...dit];
  const groups=[{id:'dae',title:'Diploma programs',desc:'Three-year DAE and one-year DIT qualifications',Icon:GraduationCap,list:diploma},{id:'vocational',title:'Vocational & short courses',desc:'Practical, skills-based training programs',Icon:Wrench,list:vocational}];
  const navigation=[{id:'dae',label:'DAE diplomas',Icon:GraduationCap,list:dae},{id:'dit',label:'DIT diploma',Icon:Monitor,list:dit},{id:'vocational',label:'Short courses',Icon:Wrench,list:vocational}];
  return <>
    <section className="bg-brand-950 py-12 text-white sm:py-16"><div className="container"><p className="mb-4 text-sm text-brand-200"><Link href="/" className="hover:text-white">Home</Link> / Programs</p><h1 className="font-serif text-4xl tracking-tight sm:text-5xl">Technical & vocational programs</h1><p className="mt-4 max-w-2xl text-lg leading-7 text-brand-100">Explore diplomas and short courses, their duration and entry requirements.</p></div></section>
    <nav aria-label="Program categories" className="border-b border-brand-100 bg-white"><div className="container flex flex-wrap gap-x-8 gap-y-3 py-4">{navigation.filter(g=>g.list.length).map(g=><a href={`#${g.id}`} key={g.id} className="flex items-center gap-2 text-sm font-bold text-brand-700 hover:underline"><g.Icon size={18}/>{g.label} ({g.list.length})</a>)}</div></nav>
    <div className="container py-10 sm:py-14">{groups.filter(g=>g.list.length).map(g=><section id={g.id} key={g.id} className="mb-14 scroll-mt-5 border-b border-brand-100 pb-12 last:border-0"><h2 className="section-title !text-[clamp(1.65rem,3vw,2.35rem)]">{g.title}</h2><p className="mt-2 text-slate-600">{g.desc}</p><div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{g.list.map(c=><div key={c.id} id={dit.includes(c)?"dit":undefined} className="scroll-mt-5"><CourseCard course={c}/></div>)}</div></section>)}{!courses.length&&<p className="py-8">Programs will be published soon.</p>}
    <div className="flex flex-wrap items-center justify-between gap-5 rounded-lg border border-brand-100 bg-brand-50 p-6"><div><h2 className="font-serif text-2xl text-brand-950">Ready to apply?</h2><p className="mt-2 text-sm text-slate-600">Review the admission process and contact the institute for current details.</p></div><Link href="/admission" className="inline-flex items-center gap-2 rounded-md bg-brand-800 px-5 py-3 font-bold text-white">Admission information <ArrowRight size={16}/></Link></div></div>
  </>;
}
