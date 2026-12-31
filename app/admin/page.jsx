"use client";

import { useEffect, useState } from "react";
import AdminSidebar from "@/components/AdminSidebar";
import AdminNavbar from "@/components/AdminNavbar";
import { isVideo } from "@/lib/media";
import { upload as uploadBlob } from "@vercel/blob/client";

const emptyCourse = { title: "", slug: "", duration: "", eligibility: "", short_description: "", full_description: "", skills: "", career_opportunities: "", image: "", status: "published" };
const emptyAnnouncement = { title: "", description: "", category: "General", date: new Date().toISOString().slice(0, 10), is_important: false, status: "published", attachment: "" };
const emptyGallery = { title: "", category: "Campus", image: "" };

export default function AdminPage() {
  const [active, setActive] = useState("overview");
  return (
    <section className="bg-slate-50 py-8">
      <div className="container grid gap-6 lg:grid-cols-[260px_1fr]">
        <AdminSidebar active={active} setActive={setActive} />
        <div>
          <AdminNavbar />
          {active === "overview" && <Overview />}
          {active === "courses" && <CrudManager title="Manage Courses" api="/api/courses" empty={emptyCourse} fields={courseFields} uploadField="image" />}
          {active === "announcements" && <CrudManager title="Posts & announcements" api="/api/announcements" empty={emptyAnnouncement} fields={announcementFields} uploadField="attachment" />}
          {active === "gallery" && <CrudManager title="Photos & videos" api="/api/gallery" empty={emptyGallery} fields={galleryFields} uploadField="image" />}
          {active === "alumni" && <AlumniManager />}
          {active === "messages" && <MessageManager />}
          {active === "settings" && <SettingsManager />}
          {active === "profile" && <ProfileManager />}
        </div>
      </div>
    </section>
  );
}

function Overview() {
  const [stats, setStats] = useState(null);
  useEffect(() => { fetch("/api/dashboard").then((r) => r.json()).then((d) => setStats(d.stats)); }, []);
  const cards = stats ? Object.entries(stats) : [];
  return <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">{cards.map(([label, value]) => <div key={label} className="rounded-md bg-white p-5 shadow-soft"><p className="text-3xl font-black text-brand-800">{value}</p><p className="mt-2 text-sm font-bold capitalize text-slate-500">{label}</p></div>)}</div>;
}

function CrudManager({ title, api, empty, fields, uploadField, deleteOnly }) {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [uploadKey,setUploadKey] = useState(0);
  const gallery = api === "/api/gallery";
  async function call(url,options) {
    const res=await fetch(url,options);
    const json=await res.json();
    if(!res.ok) throw Error(json.details?.map?.(x=>x.path.join(".")+": "+x.message).join("; ") || json.message || "Request failed.");
    return json;
  }
  async function load() {
    try {setItems((await call(api+"?admin=1")).items || []);} catch(e){setMessage(e.message);}
  }
  useEffect(()=>{load();},[api]);
  function reset(){setForm(empty);setEditing(null);setUploadKey(x=>x+1);}
  async function upload(file) {
    setBusy(true);setMessage("Uploading…");
    try {
      const folder=gallery?"gallery":uploadField==="image"?"images":"files";
      const {mode}=await call("/api/upload");
      let url;
      if(mode==="blob") {
        const types={"image/jpeg":"jpg","image/png":"png","image/webp":"webp","image/gif":"gif","application/pdf":"pdf","video/mp4":"mp4","video/webm":"webm"};
        const extension=types[file.type];
        if(!extension) throw Error("Choose a supported file type.");
        const isVideoFile=file.type.startsWith("video/");
        if(file.size>(isVideoFile?50:4)*1024*1024) throw Error("File exceeds the upload limit.");
        const blob=await uploadBlob("gtvc-media/"+folder+"/"+crypto.randomUUID()+"."+extension,file,{access:"public",handleUploadUrl:"/api/blob-upload",multipart:isVideoFile});
        url=blob.url;
      } else if(mode==="filesystem") {
        const data=new FormData();data.append("file",file);data.append("folder",folder);
        url=(await call("/api/upload",{method:"POST",body:data})).path;
      } else throw Error("Connect Vercel Blob storage to enable permanent uploads.");
      setForm(old=>({...old,[uploadField]:url}));
      setMessage("Upload complete. Save to publish the record.");
    } catch(e){setMessage(e.message);setUploadKey(x=>x+1);}
    finally{setBusy(false);}
  }
  async function save(event) {
    event.preventDefault();setBusy(true);setMessage("Saving…");
    try {
      await call(editing?api+"/"+editing:api,{method:editing?"PUT":"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});
      reset();setMessage("Saved successfully.");await load();
    } catch(e){setMessage(e.message);}finally{setBusy(false);}
  }
  async function remove(id) {
    if(!confirm("Remove this record from the website?"))return;
    setBusy(true);
    try {await call(api+"/"+id,{method:"DELETE"});if(editing===id)reset();setMessage("Removed from the website.");await load();}
    catch(e){setMessage(e.message);}finally{setBusy(false);}
  }
  const preview=(url,title)=>url && (isVideo(url)?<video src={url} controls preload="metadata" className="max-h-48 w-full rounded-lg bg-black"/>: /\.pdf$/i.test(url)?<a href={url} target="_blank" rel="noreferrer" className="font-bold text-brand-700 underline">View PDF</a>:<img src={url} alt={title || "Media preview"} className="max-h-48 w-full rounded-lg object-contain bg-slate-100"/>);
  return <div className="grid gap-6">
    <form onSubmit={save} className="rounded-xl bg-white p-5 md:p-6 shadow-soft ring-1 ring-slate-200">
      <h2 className="text-2xl font-bold text-brand-900">{title}</h2>
      {gallery&&<p className="mt-2 text-sm text-slate-600">Choose a photo or video, enter its title and category, then publish it.</p>}
      <div className="mt-5 grid gap-4 md:grid-cols-2">{fields.filter(field=>field.name!==uploadField).map(field=><Field key={field.name} field={field} form={form} setForm={setForm}/>)}</div>
      {uploadField&&<div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4">
        <label className="block font-semibold text-brand-900">{gallery?"Choose photo or video":"Upload attachment or image"}<input key={uploadKey} disabled={busy} type="file" accept={gallery?"image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm":uploadField==="attachment"?"image/*,application/pdf":"image/*"} className="mt-3 block w-full text-sm" onChange={e=>e.target.files?.[0]&&upload(e.target.files[0])}/></label>
        <p className="mt-2 text-xs text-slate-500">{gallery?"Photos up to 4 MB · MP4/WebM up to 50 MB (hosting limits apply)":"Up to 4 MB"}</p>
        <div className="mt-3">{preview(form[uploadField],form.title)}</div>
      </div>}
      <div className="mt-5 flex flex-wrap items-center gap-3"><button disabled={busy || (gallery&&!form.image)} className="rounded-lg bg-brand-700 px-5 py-3 font-bold text-white disabled:opacity-50">{editing?"Save changes":gallery?"Publish media":"Save record"}</button>{editing&&<button disabled={busy} type="button" onClick={reset} className="rounded-lg border px-4 py-3 font-semibold">Cancel edit</button>}</div>
      {message&&<p role="status" className="mt-3 text-sm font-semibold text-brand-800">{message}</p>}
    </form>
    <div className="grid gap-3"><h3 className="text-lg font-bold text-brand-900">Existing records ({items.length})</h3>
      {items.map(item=><div key={item.id} className="flex flex-wrap items-center gap-4 rounded-xl bg-white p-4 ring-1 ring-slate-200">
        {gallery&&<div className="w-28 shrink-0">{preview(item.image,item.title)}</div>}
        <div className="min-w-0 flex-1"><p className="font-bold text-brand-900">{item.title || item.full_name || item.subject}</p><p className="text-sm text-slate-500">{item.category || item.duration} {item.status&&" · "+item.status}</p></div>
        <div className="flex gap-2">{!deleteOnly&&<button disabled={busy} onClick={()=>{setForm({...empty,...item,date:item.date?String(item.date).slice(0,10):empty.date});setEditing(item.id);setUploadKey(x=>x+1);window.scrollTo({top:0,behavior:"smooth"});}} className="rounded-lg bg-brand-50 px-3 py-2 font-semibold text-brand-800">Edit</button>}<button disabled={busy} onClick={()=>remove(item.id)} className="rounded-lg bg-red-50 px-3 py-2 font-semibold text-red-700">Delete</button></div>
      </div>)}
      {!items.length&&<p className="rounded-lg bg-white p-4 text-slate-500">No records yet.</p>}
    </div>
  </div>;
}

function Field({ field, form, setForm }) {
  const value = form[field.name] ?? "";
  const common = { name: field.name, placeholder: field.label, value, onChange: (e) => setForm((old) => ({ ...old, [field.name]: field.type === "checkbox" ? e.target.checked : e.target.value })) };
  if (field.type === "textarea") return <label className="grid gap-1.5 font-semibold text-sm md:col-span-2">{field.label}<textarea {...common} rows={4} className="rounded-md border-slate-200 font-normal" /></label>;
  if (field.type === "select") return <label className="grid gap-1.5 font-semibold text-sm">{field.label}<select {...common} className="rounded-md border-slate-200 font-normal">{field.options.map((o) => <option key={o}>{o}</option>)}</select></label>;
  if (field.type === "checkbox") return <label className="flex items-center gap-2 rounded-md bg-brand-50 px-3 py-2 font-bold text-brand-900"><input type="checkbox" checked={Boolean(value)} onChange={common.onChange} /> {field.label}</label>;
  return <label className="grid gap-1.5 text-sm font-semibold">{field.label}<input {...common} type={field.type || "text"} className="rounded-md border-slate-200 font-normal" /></label>;
}

const courseFields = [
  { name: "title", label: "Course title" }, { name: "slug", label: "slug-example" }, { name: "duration", label: "Duration" }, { name: "eligibility", label: "Eligibility" },
  { name: "short_description", label: "Short description", type: "textarea" }, { name: "full_description", label: "Full description", type: "textarea" },
  { name: "skills", label: "Skills / outcomes", type: "textarea" }, { name: "career_opportunities", label: "Career opportunities", type: "textarea" }, { name: "image", label: "Image URL" },
  { name: "status", label: "Status", type: "select", options: ["published", "draft"] }
];
const announcementFields = [
  { name: "title", label: "Title" }, { name: "category", label: "Category" }, { name: "date", label: "Date", type: "date" }, { name: "status", label: "Status", type: "select", options: ["published", "draft"] },
  { name: "description", label: "Description", type: "textarea" }, { name: "attachment", label: "Attachment URL" }, { name: "is_important", label: "Important", type: "checkbox" }
];
const galleryFields = [{ name: "title", label: "Photo or video title" }, { name: "category", label: "Category", type: "select", options: ["Campus", "Classrooms", "Labs", "Workshops", "Events", "Administration", "Other"] }, { name: "image", label: "Media URL" }];

function AlumniManager() {
  const [items, setItems] = useState([]);
  const load = () => fetch("/api/alumni").then((r) => r.json()).then((d) => setItems(d.items || []));
  useEffect(() => { load(); }, []);
  const status = async (id, value) => { await fetch(`/api/alumni/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: value }) }); load(); };
  const remove = async (id) => { await fetch(`/api/alumni/${id}`, { method: "DELETE" }); load(); };
  return <List title="Manage Alumni" items={items} render={(item) => <><button onClick={() => status(item.id, "approved")} className="rounded-md bg-green-50 px-3 py-2 font-bold text-green-700">Approve</button><button onClick={() => status(item.id, "rejected")} className="rounded-md bg-yellow-50 px-3 py-2 font-bold text-yellow-700">Reject</button><button onClick={() => remove(item.id)} className="rounded-md bg-red-50 px-3 py-2 font-bold text-red-700">Delete</button></>} />;
}

function MessageManager() {
  const [items, setItems] = useState([]);
  const load = () => fetch("/api/contact").then((r) => r.json()).then((d) => setItems(d.items || []));
  useEffect(() => { load(); }, []);
  const update = async (id, status) => { await fetch(`/api/contact/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) }); load(); };
  const remove = async (id) => { await fetch(`/api/contact/${id}`, { method: "DELETE" }); load(); };
  return <List title="Contact Messages" items={items} render={(item) => <><button onClick={() => update(item.id, item.status === "read" ? "unread" : "read")} className="rounded-md bg-brand-50 px-3 py-2 font-bold text-brand-800">Toggle Read</button><button onClick={() => remove(item.id)} className="rounded-md bg-red-50 px-3 py-2 font-bold text-red-700">Delete</button></>} />;
}

function List({ title, items, render }) {
  return <div className="grid gap-3"><h2 className="text-2xl font-black text-brand-900">{title}</h2>{items.map((item) => <div key={item.id} className="rounded-md bg-white p-4 shadow-soft"><p className="font-black text-brand-900">{item.full_name || item.name || item.subject}</p><p className="mt-1 text-sm text-slate-600">{item.course || item.email} - {item.status}</p><p className="mt-2 text-sm text-slate-600">{item.message || item.success_story}</p><div className="mt-3 flex flex-wrap gap-2">{render(item)}</div></div>)}</div>;
}

function SettingsManager() {
  const fields = ["institute_name", "short_name", "tagline", "mission", "vision", "objectives", "principal_message", "phone", "email", "address", "facebook", "instagram", "youtube", "whatsapp"];
  const [form, setForm] = useState({});
  const [message, setMessage] = useState("");
  useEffect(() => { fetch("/api/settings").then((r) => r.json()).then((d) => setForm(d.settings || {})); }, []);
  async function save(e) {
    e.preventDefault();
    const res = await fetch("/api/settings", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setMessage(res.ok ? "Settings updated." : "Update failed.");
  }
  return <form onSubmit={save} className="rounded-md bg-white p-6 shadow-soft"><h2 className="text-2xl font-black text-brand-900">Site Settings</h2><div className="mt-5 grid gap-4 md:grid-cols-2">{fields.map((name) => <textarea key={name} rows={["mission", "vision", "objectives", "principal_message"].includes(name) ? 4 : 1} value={form[name] || ""} onChange={(e) => setForm((old) => ({ ...old, [name]: e.target.value }))} placeholder={name.replaceAll("_", " ")} className="rounded-md border-slate-200" />)}</div><button className="mt-5 rounded-md bg-brand-700 px-5 py-3 font-bold text-white">Save Settings</button>{message && <span className="ml-4 text-sm font-semibold text-brand-700">{message}</span>}</form>;
}

function ProfileManager() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  async function save(e) {
    e.preventDefault();
    const res = await fetch("/api/profile", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setMessage(res.ok ? "Profile updated." : "Update failed.");
  }
  return <form onSubmit={save} className="grid gap-4 rounded-md bg-white p-6 shadow-soft"><h2 className="text-2xl font-black text-brand-900">Admin Profile</h2><input placeholder="Name" className="rounded-md border-slate-200" onChange={(e) => setForm({ ...form, name: e.target.value })} /><input placeholder="Email" type="email" className="rounded-md border-slate-200" onChange={(e) => setForm({ ...form, email: e.target.value })} /><input placeholder="New password" type="password" className="rounded-md border-slate-200" onChange={(e) => setForm({ ...form, password: e.target.value })} /><button className="rounded-md bg-brand-700 px-5 py-3 font-bold text-white">Update Profile</button>{message && <p className="text-sm font-semibold text-brand-700">{message}</p>}</form>;
}

