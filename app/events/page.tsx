import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { useNavbarScroll } from "@/components/hooks";
import { useEffect } from "react";
 
const MOCK_EVENTS = [
  { id:"1", title:"Marketinq Meetup #12", date:"15 İyun 2025", time:"19:00", location:"Impact Hub Bakı", type:"Meetup", capacity:40, description:"Rəqəmsal marketinqdə 2025 trendləri: AI, personalization və performans.", color:"#FF6B35", gradient:"linear-gradient(135deg,#FF6B35,#F7931E)", filled:28 },
  { id:"2", title:"UX/UI Design Workshop", date:"22 İyun 2025", time:"14:00", location:"Texnopark Bakı", type:"Workshop", capacity:25, description:"Figma ilə sıfırdan prototip: real case study üzərindən praktik dərs.", color:"#30CFD0", gradient:"linear-gradient(135deg,#30CFD0,#667EEA)", filled:20, hot:true },
  { id:"3", title:"Startup Pitch Night", date:"29 İyun 2025", time:"18:30", location:"SABAH Hub", type:"Pitch", capacity:60, description:"10 startap 5 dəqiqəlik pitch edir, investorlar qiymətləndirir.", color:"#667EEA", gradient:"linear-gradient(135deg,#667EEA,#764BA2)", filled:35 },
  { id:"4", title:"AI Tools Masterclass", date:"6 İyul 2025", time:"19:00", location:"Online / Zoom", type:"Online", capacity:100, description:"ChatGPT, Claude, Midjourney — iş proseslərini avtomatlaşdırmaq.", color:"#4FACFE", gradient:"linear-gradient(135deg,#4FACFE,#00F2FE)", filled:67, hot:true },
  { id:"5", title:"SEO Konfransı 2025", date:"20 İyul 2025", time:"10:00", location:"Hilton Baku", type:"Konfrans", capacity:150, description:"Azərbaycanda ilk SEO konfransı. 8 spiker, 150+ iştirakçı.", color:"#F7971E", gradient:"linear-gradient(135deg,#F7971E,#FFD200)", filled:89 },
  { id:"6", title:"DWC Community Günü", date:"3 Avqust 2025", time:"15:00", location:"Bakı", type:"Networking", capacity:200, description:"Bütün qrup üzvlərinin bir araya gəldiyi illik community günü.", color:"#FC466B", gradient:"linear-gradient(135deg,#FC466B,#3F5EFB)", filled:44, hot:true },
];
 
type EventItem = typeof MOCK_EVENTS[0];
 
const TYPES = ["Hamısı","Meetup","Workshop","Pitch","Online","Konfrans","Networking"];
 
const inputStyle: React.CSSProperties = {
  padding:"11px 14px", borderRadius:11,
  border:"1.5px solid rgba(26,26,46,0.1)", background:"#F5F3EF",
  fontSize:14, outline:"none", width:"100%"
};
 
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:5 }}>
      <label style={{ fontSize:12, fontWeight:600, color:"rgba(26,26,46,0.55)" }}>{label}</label>
      {children}
    </div>
  );
}
 
export default function EventsPage() {
  const [filter, setFilter] = useState("Hamısı");
  const [modal, setModal] = useState<EventItem | null>(null);
  const [regForm, setRegForm] = useState({ name:"", email:"" });
  const [registered, setRegistered] = useState<Record<string, boolean>>({});
  const [regLoading, setRegLoading] = useState(false);
  const [regDone, setRegDone] = useState(false);
 
  useNavbarScroll();
 
  const filtered = filter === "Hamısı" ? MOCK_EVENTS : MOCK_EVENTS.filter(e => e.type === filter);
 
  useEffect(() => {
    const timeout = setTimeout(() => {
      const els = document.querySelectorAll(".fade-up");
      els.forEach(el => el.classList.remove("visible"));
      const observer = new IntersectionObserver(
        (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
        { threshold: 0.08 }
      );
      els.forEach(el => observer.observe(el));
      return () => observer.disconnect();
    }, 30);
    return () => clearTimeout(timeout);
  }, [filter]);
 
  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    if (!modal || !regForm.name || !regForm.email) return;
    setRegLoading(true);
    try {
      const supabase = createClient();
      await supabase.from("event_registrations").insert({
        event_id: modal.id, name: regForm.name, email: regForm.email,
      } as any);
    } catch {}
    setRegistered(r => ({ ...r, [modal.id]: true }));
    setRegLoading(false);
    setRegDone(true);
    setTimeout(() => {
      setModal(null);
      setRegDone(false);
      setRegForm({ name:"", email:"" });
    }, 1800);
  }
 
  return (
    <div style={{ minHeight:"100vh", background:"#F5F3EF" }}>
 
      {/* NAVBAR */}
      <nav className="navbar">
        <Link href="/" className="nav-logo">DWC<span>.</span>AZ<sub>Community</sub></Link>
        <div className="nav-links">
          {([["/#groups","Qruplar"],["/jobs","İş Elanları"],["/events","Tədbirlər"],["/resources","Resurslar"]] as [string,string][]).map(([h,l]) => (
            <Link key={h} href={h} className={`nav-link${h==="/events"?" active":""}`}>{l}</Link>
          ))}
        </div>
        <Link href="/auth" className="btn btn-outline" style={{ padding:"8px 14px", fontSize:13 }}>Giriş</Link>
      </nav>
 
      {/* PAGE HERO */}
      <div className="page-hero">
        <div className="page-hero-inner">
          <div className="page-hero-badge">🎯 Tədbirlər</div>
          <h1 className="page-hero-title">Offline və online <span>tədbirlər.</span></h1>
          <p className="page-hero-desc">Meetup, workshop, hackathon — peşəkar networking üçün ən yaxşı platforma.</p>
        </div>
      </div>
 
      {/* CONTENT */}
      <div className="section" style={{ paddingTop:36 }}>
 
        {/* Filter */}
        <div className="fade-up" style={{ marginBottom:28 }}>
          <div className="filter-wrap">
            {TYPES.map(t => (
              <button key={t} className={`filter-btn${filter===t?" active":""}`} onClick={() => setFilter(t)}>{t}</button>
            ))}
          </div>
        </div>
 
        {/* Events Grid */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16 }}>
          {filtered.map((ev, i) => {
            const pct = Math.round((ev.filled / ev.capacity) * 100);
            const softC = ev.color + "18";
            return (
              <div
                key={ev.id}
                className={`fade-up fade-up-delay-${Math.min(i % 3 + 1, 4)}`}
                style={{ background:"#fff", borderRadius:24, border:"1px solid rgba(26,26,46,0.06)", overflow:"hidden", boxShadow:"0 2px 8px rgba(26,26,46,0.06)", transition:"all 0.25s cubic-bezier(0.23,1,0.32,1)", cursor:"pointer" }}
                onClick={() => { setModal(ev); setRegDone(false); }}
              >
                {/* Header */}
                <div style={{ background:ev.gradient, padding:"22px 22px 18px", position:"relative", minHeight:110 }}>
                  <div style={{ display:"inline-flex", alignItems:"center", background:"rgba(255,255,255,0.2)", backdropFilter:"blur(8px)", color:"#fff", padding:"3px 10px", borderRadius:100, fontSize:10, fontWeight:700, letterSpacing:"0.06em", textTransform:"uppercase", marginBottom:10 }}>{ev.type}</div>
                  {(ev as any).hot && (
                    <div style={{ position:"absolute", top:14, right:14, background:"rgba(255,255,255,0.2)", backdropFilter:"blur(8px)", color:"#fff", padding:"3px 9px", borderRadius:100, fontSize:10, fontWeight:700 }}>🔥 Trend</div>
                  )}
                  <div style={{ fontFamily:"var(--font-display)", fontSize:18, fontWeight:900, color:"#fff", letterSpacing:"-0.02em", lineHeight:1.15, fontStyle:"normal" }}>{ev.title}</div>
                </div>
 
                {/* Body */}
                <div style={{ padding:"18px 22px 22px" }}>
                  <div style={{ fontSize:13, lineHeight:1.55, color:"rgba(26,26,46,0.55)", marginBottom:12 }}>{ev.description}</div>
                  <div style={{ display:"flex", flexDirection:"column", gap:5, marginBottom:14 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:8, fontSize:12, color:"rgba(26,26,46,0.55)", fontWeight:500 }}>
                      <span>📅</span>{ev.date} · {ev.time}
                    </div>
                    <div style={{ display:"flex", alignItems:"center", gap:8, fontSize:12, color:"rgba(26,26,46,0.55)", fontWeight:500 }}>
                      <span>📍</span>{ev.location}
                    </div>
                  </div>
 
                  {/* Progress */}
                  <div style={{ marginBottom:16 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:"rgba(26,26,46,0.35)", marginBottom:5, fontWeight:600 }}>
                      <span>{ev.filled}/{ev.capacity} qeydiyyat</span>
                      <span>{pct}%</span>
                    </div>
                    <div style={{ height:6, background:"rgba(26,26,46,0.07)", borderRadius:100 }}>
                      <div style={{ height:"100%", width:`${pct}%`, background:ev.color, borderRadius:100, transition:"width 0.5s" }} />
                    </div>
                  </div>
 
                  <button
                    style={{ width:"100%", padding:10, borderRadius:12, border:"none", fontSize:13, fontWeight:700, cursor:"pointer", transition:"all 0.2s", background:registered[ev.id] ? "rgba(17,153,142,0.1)" : softC, color:registered[ev.id] ? "#11998E" : ev.color }}
                    onClick={e => { e.stopPropagation(); if (!registered[ev.id]) setModal(ev); }}
                  >
                    {registered[ev.id] ? "✓ Qeydiyyatdasınız" : "Qeydiyyatdan keç →"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
 
      {/* REGISTRATION MODAL */}
      {modal && (
        <div
          style={{ position:"fixed", inset:0, zIndex:500, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}
          onClick={() => setModal(null)}
        >
          <div style={{ position:"absolute", inset:0, background:"rgba(26,26,46,0.5)", backdropFilter:"blur(6px)" }} />
          <div
            style={{ background:"#fff", borderRadius:24, width:"100%", maxWidth:460, position:"relative", zIndex:1, overflow:"hidden", boxShadow:"0 20px 56px rgba(26,26,46,0.13)" }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ background:modal.gradient, padding:"28px 28px 24px" }}>
              <div style={{ fontSize:11, fontWeight:700, color:"rgba(255,255,255,0.65)", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:6 }}>{modal.type}</div>
              <div style={{ fontFamily:"var(--font-display)", fontSize:22, fontWeight:900, color:"#fff", letterSpacing:"-0.02em", marginBottom:6, fontStyle:"normal" }}>{modal.title}</div>
              <div style={{ fontSize:13, color:"rgba(255,255,255,0.65)" }}>📅 {modal.date} · {modal.time} &nbsp;|&nbsp; 📍 {modal.location}</div>
            </div>
 
            <div style={{ padding:28 }}>
              {regDone ? (
                <div style={{ textAlign:"center", padding:"16px 0" }}>
                  <div style={{ fontSize:48, marginBottom:12 }}>🎉</div>
                  <div style={{ fontFamily:"var(--font-display)", fontSize:20, fontWeight:900, fontStyle:"normal", marginBottom:6 }}>Qeydiyyat tamamlandı!</div>
                  <div style={{ fontSize:13, color:"rgba(26,26,46,0.35)" }}>Sizi tədbirə gözləyirik.</div>
                </div>
              ) : (
                <form onSubmit={handleRegister} style={{ display:"flex", flexDirection:"column", gap:14 }}>
                  <div style={{ fontSize:14, color:"rgba(26,26,46,0.55)", marginBottom:4 }}>Qeydiyyat üçün məlumatlarınızı daxil edin:</div>
                  <Field label="Ad Soyad *">
                    <input style={inputStyle} placeholder="Adınız" value={regForm.name} onChange={e => setRegForm(f => ({ ...f, name:e.target.value }))} required />
                  </Field>
                  <Field label="Email *">
                    <input style={inputStyle} type="email" placeholder="siz@email.com" value={regForm.email} onChange={e => setRegForm(f => ({ ...f, email:e.target.value }))} required />
                  </Field>
                  <div style={{ display:"flex", gap:10, marginTop:4 }}>
                    <button type="submit" disabled={regLoading} className="btn btn-accent" style={{ flex:1, justifyContent:"center" }}>
                      {regLoading ? "..." : "Qeydiyyatdan keç →"}
                    </button>
                    <button type="button" className="btn btn-outline" onClick={() => setModal(null)}>Ləğv et</button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
 
      {/* FOOTER */}
      <footer className="footer container">
        <div className="footer-logo">DWC<span>.</span>AZ</div>
        <div style={{ display:"flex", gap:20 }}>
          <Link href="/jobs" style={{ color:"rgba(26,26,46,0.35)", fontWeight:500 }}>İş Elanları</Link>
          <Link href="/events" style={{ color:"rgba(26,26,46,0.35)", fontWeight:500 }}>Tədbirlər</Link>
        </div>
        <span>Bakı 🇦🇿 · 2025</span>
      </footer>
    </div>
  );
}