"use client";
import { useEffect, useState } from "react";
import { X, Play, Image as ImageIcon } from "lucide-react";
import { isVideo } from "@/lib/media";

export default function GalleryGrid({ images }) {
  const [category,setCategory]=useState("All");
  const [active,setActive]=useState(null);
  const categories=["All",...new Set(images.map(i=>i.category))];
  const filtered=category==="All"?images:images.filter(i=>i.category===category);
  useEffect(()=>{if(!active)return;const close=e=>{if(e.key==="Escape")setActive(null)};document.addEventListener("keydown",close);return()=>document.removeEventListener("keydown",close)},[active]);
  return <>
    <div className="mb-6 flex flex-wrap gap-2">{categories.map(c=><button key={c} type="button" aria-pressed={category===c} onClick={()=>setCategory(c)} className={`rounded-full border px-4 py-2 text-sm font-semibold ${category===c?"border-brand-900 bg-brand-900 text-white":"border-slate-200 bg-white text-slate-700 hover:bg-brand-50"}`}>{c}</button>)}</div>
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{filtered.map(item=><button key={item.id} onClick={()=>setActive(item)} className="overflow-hidden rounded-xl border border-slate-200 bg-white text-left hover:shadow-soft">
      <div className="relative aspect-[4/3] bg-slate-100">
        {isVideo(item.image)?<><video src={item.image} preload="metadata" muted className="h-full w-full object-cover"/><span className="absolute inset-0 grid place-items-center bg-black/15"><Play className="rounded-full bg-white p-3 text-brand-900" size={52}/></span></>:<img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-cover"/>}
      </div><div className="p-4"><p className="font-bold text-brand-900">{item.title}</p><p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">{isVideo(item.image)?<Play size={14}/>:<ImageIcon size={14}/>} {item.category}</p></div>
    </button>)}</div>
    {!filtered.length&&<p className="rounded-lg border border-slate-200 p-8 text-center text-slate-500">No media in this category.</p>}
    {active&&<div role="dialog" aria-modal="true" aria-label={active.title} className="fixed inset-0 z-[100] grid place-items-center bg-black/90 p-4" onClick={()=>setActive(null)}><button autoFocus aria-label="Close preview" onClick={()=>setActive(null)} className="absolute right-4 top-4 rounded-full bg-white p-2 text-black"><X/></button><div className="w-full max-w-4xl overflow-hidden rounded-xl bg-black" onClick={e=>e.stopPropagation()}>{isVideo(active.image)?<video src={active.image} controls autoPlay playsInline className="max-h-[75vh] w-full"/>:<img src={active.image} alt={active.title} className="max-h-[75vh] w-full object-contain"/>}<p className="bg-brand-900 p-4 text-white">{active.title}</p></div></div>}
  </>;
}
