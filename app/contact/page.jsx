import { Clock, Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { getSettings } from "@/lib/institute-settings";

export const metadata = { title: "Contact | GTVC (Women) Paroa" };

export default async function ContactPage() {
  const settings = await getSettings();
  return (
    <section className="section bg-white min-h-[70vh]">
      <div className="container">
        <div className="animate-fade-in-down">
          <p className="font-extrabold text-gold uppercase tracking-wider text-xs">Contact</p>
          <h1 className="section-title mt-3 text-brand-950 font-black tracking-tight leading-none">Contact the institute office</h1>
        </div>
        
        <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] items-start">
          <div className="space-y-4 animate-slide-in-left">
            <Info icon={Phone} label="Phone Number" value={settings.phone} />
            <Info icon={Mail} label="Email Address" value={settings.email} />
            <Info icon={MapPin} label="Campus Address" value={settings.address} />
            <Info icon={Clock} label="Office Timing" value="Monday to Friday, 8:00 AM to 3:00 PM" />
            
            <figure className="mt-6 overflow-hidden rounded-xl border border-slate-200">
              <img src="/campus/entrance.jpg" alt="GTVC (Women) Paroa campus entrance" className="aspect-[4/3] w-full object-cover" loading="lazy"/>
              <figcaption className="p-4"><a href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(settings.address)} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-700">Search for campus on Maps</a></figcaption>
            </figure>
          </div>
          
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

function Info({ icon: Icon, label, value }) {
  return (
    <div className="flex gap-4 rounded-2xl bg-brand-50/50 border border-brand-100/30 p-5 items-center transition-all duration-300 hover:bg-brand-50 hover:shadow-sm">
      <div className="rounded-xl bg-brand-700 p-3 text-white">
        <Icon className="shrink-0" size={18} className="stroke-[2.5]" />
      </div>
      <div>
        <p className="font-extrabold text-brand-950 text-sm">{label}</p>
        <p className="text-slate-600 mt-0.5 text-sm font-semibold">{value}</p>
      </div>
    </div>
  );
}

