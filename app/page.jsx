import Link from "next/link";
import { ArrowRight, MapPin, BookOpen, GraduationCap, Wrench, UsersRound } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import CourseCard from "@/components/CourseCard";
import AnnouncementCard from "@/components/AnnouncementCard";
import GalleryGrid from "@/components/GalleryGrid";
import { getPublicAnnouncements, getPublicCourses, getPublicGallery, getSettings } from "@/lib/content";

export const dynamic = "force-dynamic";
function SectionHeading({title,href,label}) {
  return <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><h2 className="section-title">{title}</h2>{href && <Link className="inline-flex items-center gap-2 font-bold text-brand-700" href={href}>{label}<ArrowRight size={17}/></Link>}</div>;
}
export default async function HomePage() {
  const [settings, announcements, courses, gallery] = await Promise.all([getSettings(),getPublicAnnouncements(3),getPublicCourses(6),getPublicGallery(6)]);
  return <>
    <HeroSection settings={settings}/>
    <section className="border-b border-slate-200 bg-white"><div className="container grid grid-cols-2 gap-4 py-6 md:grid-cols-4">
      {[[BookOpen,"Courses","/courses"],[GraduationCap,"Admissions","/admission"],[Wrench,"Facilities","/facilities"],[UsersRound,"Alumni","/alumni"]].map(([Icon,title,href])=><Link href={href} key={href} className="flex items-center gap-3 rounded-lg px-3 py-4 font-semibold text-brand-900 hover:bg-brand-50"><Icon size={24} className="text-brand-600"/>{title}<ArrowRight size={15} className="ml-auto hidden sm:block"/></Link>)}
    </div></section>
    {announcements.length>0 && <section className="section bg-slate-50"><div className="container"><SectionHeading title="Latest announcements" href="/announcements" label="All updates"/><div className="grid gap-5 md:grid-cols-3">{announcements.map(a=><AnnouncementCard key={a.id} announcement={a}/>)}</div></div></section>}
    <section className="section bg-white"><div className="container grid items-center gap-10 lg:grid-cols-2">
      <img src="/campus/corridor.jpg" alt="Bright corridor inside GTVC (Women) Paroa" className="aspect-[4/3] w-full rounded-xl object-cover" loading="lazy"/>
      <div><h2 className="section-title">Building skills. Creating opportunities.</h2><p className="mt-5 text-base leading-7 text-slate-600">{settings.institute_name} provides technical and vocational education for women in Paroa, with an emphasis on practical learning and career development.</p><p className="mt-4 leading-7 text-slate-600">{settings.mission}</p><Link href="/about" className="mt-6 inline-flex items-center gap-2 font-bold text-brand-700">About the institute <ArrowRight size={17}/></Link></div>
    </div></section>
    <section className="section bg-slate-50"><div className="container"><SectionHeading title="Explore our programs" href="/courses" label="All courses"/><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{courses.map(course=><CourseCard key={course.id} course={course}/>)}</div></div></section>
    <section className="section bg-white"><div className="container grid items-center gap-8 lg:grid-cols-[.8fr_1.2fr]"><img src="/campus/office.jpg" alt="Institute office" className="w-full rounded-xl aspect-[4/3] object-cover" loading="lazy"/><div><h2 className="section-title">Principal’s message</h2><blockquote className="mt-5 border-l-4 border-gold pl-5 text-lg text-slate-600 leading-8">{settings.principal_message}</blockquote><p className="mt-4 font-semibold text-brand-900">Principal, {settings.short_name}</p></div></div></section>
    <section className="section bg-slate-50"><div className="container"><SectionHeading title="Campus life" href="/gallery" label="View gallery"/><GalleryGrid images={gallery}/></div></section>
    <section className="section bg-brand-900 text-white"><div className="container grid items-center gap-8 lg:grid-cols-[1fr_.65fr]"><div><h2 className="text-3xl font-bold tracking-tight">Start your next chapter</h2><p className="mt-4 max-w-lg text-brand-100 leading-7">Explore eligibility, programs and the admission process. Contact the institute office for the latest information.</p><Link href="/admission" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-gold px-5 py-3 font-bold text-brand-950">Admission details <ArrowRight size={17}/></Link></div><div className="border-l border-white/20 pl-6"><h3 className="font-semibold text-xl">Visit the institute</h3><p className="mt-4 flex items-start gap-3 text-brand-100"><MapPin size={19} className="shrink-0"/>{settings.address}</p><Link href="/contact" className="mt-4 inline-block font-semibold text-gold">Contact us</Link></div></div></section>
  </>;
}
