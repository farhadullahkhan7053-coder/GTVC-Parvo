"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { ArrowUpRight, Menu, X, MapPin } from 'lucide-react';

const links = [['Home','/'],['About the Institute','/about'],['Programs','/courses'],['Admissions','/admission'],['News & Notices','/announcements'],['Facilities','/facilities'],['Gallery','/gallery'],['Alumni','/alumni'],['Contact','/contact']];
export default function Header({settings}) {
  const [open,setOpen]=useState(false);
  const pathname=usePathname();
  const active=href=>pathname===href||(href!=='/'&&pathname?.startsWith(href+'/'));
  return <header className="relative z-50 border-b border-brand-100 bg-white">
    <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-4">Skip to content</a>
    <div className="bg-brand-950 text-brand-100"><div className="container flex flex-wrap items-center justify-between gap-2 py-2.5 text-[12px] font-medium"><span className="flex items-center gap-2"><MapPin size={13}/> Paroa, Dera Ismail Khan, Khyber Pakhtunkhwa</span><a href="https://kptevta.gov.pk/" target="_blank" rel="noopener noreferrer" className="hidden items-center gap-1.5 hover:text-white sm:flex">KP Technical Education & Vocational Training Authority <ArrowUpRight size={13}/></a></div></div>
    <div className="container flex items-center justify-between gap-4 py-4 md:py-5">
      <Link href="/" className="flex min-w-0 items-center gap-3 md:gap-4">
        <img src="/logo.png" alt="Institute crest" width={78} height={78} className="h-14 w-14 shrink-0 object-contain md:h-[72px] md:w-[72px]"/>
        <div className="min-w-0"><p className="max-w-[650px] text-[17px] font-bold leading-tight text-brand-950 sm:text-[23px] md:text-[27px]">{settings.institute_name}</p><p className="mt-1.5 text-xs font-semibold tracking-wide text-brand-600 md:text-sm">{settings.short_name} · Technical & Vocational Education</p></div>
      </Link>
      <Link href="/admission" className="hidden shrink-0 items-center gap-2 rounded-md bg-brand-800 px-5 py-3.5 text-sm font-semibold text-white hover:bg-brand-900 lg:flex">Admission information <ArrowUpRight size={16}/></Link>
      <button aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="mobile-navigation" className="rounded-md border border-brand-100 p-2.5 text-brand-900 lg:hidden" onClick={()=>setOpen(v=>!v)}>{open?<X/>:<Menu/>}</button>
    </div>
    <nav aria-label="Main navigation" className="hidden bg-brand-800 text-white lg:block"><div className="container flex items-stretch justify-between">{links.map(([label,href])=><Link key={href} href={href} aria-current={active(href)?'page':undefined} className={`relative flex items-center whitespace-nowrap px-2.5 py-4 text-sm font-semibold hover:bg-white/10 xl:px-4 ${active(href)?'bg-white/10 after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:bg-gold':''}`}>{label}</Link>)}</div></nav>
    {open&&<nav aria-label="Mobile navigation" id="mobile-navigation" className="border-t border-brand-100 bg-white lg:hidden"><div className="container grid gap-1 py-3">{links.map(([label,href])=><Link key={href} href={href} aria-current={active(href)?'page':undefined} className={`rounded px-4 py-3 text-sm font-semibold ${active(href)?'bg-brand-50 text-brand-800':'text-slate-700 hover:bg-brand-50'}`} onClick={()=>setOpen(false)}>{label}</Link>)}</div></nav>}
  </header>;
}
