"use client";
import { useState } from "react";
import Link from "next/link";
import { useFadeUp, useNavbarScroll } from "@/components/hooks";

const GROUPS = [
  { id:"marketing", name:"Marketinq", emoji:"📣", gradient:"linear-gradient(135deg,#FF6B35,#F7931E)", accent:"#FF6B35", soft:"rgba(255,107,53,0.09)", border:"rgba(255,107,53,0.2)", members:320, desc:"Rəqəmsal marketinq strategiyaları, kampaniya idarəetməsi və brend inkişafı.", tags:["SMM","Brend","Kampaniya"], link:"https://chat.whatsapp.com/ImIEhN8ACQgFoK5JeGyT2n?mode=gi_t", cat:"Marketinq" },
  { id:"startup", name:"Startup", emoji:"🚀", gradient:"linear-gradient(135deg,#667EEA,#764BA2)", accent:"#667EEA", soft:"rgba(102,126,234,0.09)", border:"rgba(102,126,234,0.2)", members:180, desc:"Startap ideyaları, investisiya imkanları, founder networkü və MVP prosesi.", tags:["Biznes","İnvestisiya","MVP"], link:"https://chat.whatsapp.com/CWQKJxhnsXg49i53zhHHnB?mode=gi_t", cat:"Biznes" },
  { id:"ads", name:"Reklamlar", emoji:"📢", gradient:"linear-gradient(135deg,#F953C6,#B91D73)", accent:"#F953C6", soft:"rgba(249,83,198,0.09)", border:"rgba(249,83,198,0.2)", members:240, desc:"Meta Ads, Google Ads, performans marketinqi və ödənişli reklam kampaniyaları.", tags:["Meta Ads","Google Ads","PPC"], link:"https://chat.whatsapp.com/LeYfJCXwxCs6HQxmyA9boR?mode=gi_t", cat:"Marketinq" },
  { id:"vacancy", name:"İş Elanları", emoji:"💼", gradient:"linear-gradient(135deg,#11998E,#38EF7D)", accent:"#11998E", soft:"rgba(17,153,142,0.09)", border:"rgba(17,153,142,0.2)", members:280, desc:"IT, dizayn və marketinq sahəsindəki ən son vakansiya və freelance imkanları.", tags:["Vakansiya","Remote","Freelance"], link:"https://chat.whatsapp.com/LuRvQVmL4ka3AZTNVoIP8R?mode=gi_t", cat:"Karyera", hot:true },
  { id:"ai", name:"Süni İntelekt", emoji:"🤖", gradient:"linear-gradient(135deg,#4FACFE,#00F2FE)", accent:"#4FACFE", soft:"rgba(79,172,254,0.09)", border:"rgba(79,172,254,0.2)", members:195, desc:"AI alətləri, ChatGPT, Midjourney, avtomatlaşdırma və gələcək texnologiyalar.", tags:["ChatGPT","Midjourney","AI"], link:"https://chat.whatsapp.com/HOZLRz633RKLEvNiNlE8J8?mode=gi_t", cat:"Texnologiya", hot:true },
  { id:"graphic", name:"Qrafik Dizayn", emoji:"🎨", gradient:"linear-gradient(135deg,#A18CD1,#FBC2EB)", accent:"#A18CD1", soft:"rgba(161,140,209,0.09)", border:"rgba(161,140,209,0.2)", members:210, desc:"Logo dizaynı, illüstrasiya, brend identity və vizual kommunikasiya.", tags:["Logo","İllüstrasiya","Adobe"], link:"https://chat.whatsapp.com/GqRUCVKUiEn1dLf67VIa5O?mode=gi_t", cat:"Dizayn" },
  { id:"seo", name:"SEO / SEM", emoji:"🔍", gradient:"linear-gradient(135deg,#F7971E,#FFD200)", accent:"#F7971E", soft:"rgba(247,151,30,0.09)", border:"rgba(247,151,30,0.2)", members:160, desc:"Axtarış motoru optimizasiyası, açar söz strategiyası və organik artım.", tags:["SEO","SEM","Analytics"], link:"https://chat.whatsapp.com/JGZKICrN1GK7uZAgl2CEd8?mode=gi_t", cat:"Marketinq" },
  { id:"uxui", name:"UX / UI Dizayn", emoji:"🖥️", gradient:"linear-gradient(135deg,#30CFD0,#330867)", accent:"#30CFD0", soft:"rgba(48,207,208,0.09)", border:"rgba(48,207,208,0.2)", members:190, desc:"Məhsul dizaynı, Figma, prototipləmə, istifadəçi tədqiqatı.", tags:["Figma","Prototip","Research"], link:"https://chat.whatsapp.com/HNNS0tBWdmULSxC7ei2pn9?mode=gi_t", cat:"Dizayn" },
  { id:"events", name:"Eventlər", emoji:"🎯", gradient:"linear-gradient(135deg,#FC466B,#3F5EFB)", accent:"#FC466B", soft:"rgba(252,70,107,0.09)", border:"rgba(252,70,107,0.2)", members:120, desc:"Meetup, workshop, hackathon, networking gecələri və peşəkar tədbirlər.", tags:["Meetup","Workshop","Hackathon"], link:"https://chat.whatsapp.com/I2KJFllEQqn5Rb9xO47Phe?mode=gi_t", cat:"Community" },
];

const WA_LINK = "https://chat.whatsapp.com/BNnTlyT8btR4ZhxKNMc6FN";
const CATS = ["Hamısı","Marketinq","Dizayn","Biznes","Texnologiya","Karyera","Community"];

export default function GroupsPage() {
  const [cat, setCat] = useState("Hamısı");
  const [search, setSearch] = useState("");
  useFadeUp(); useNavbarScroll();

  const filtered = GROUPS.filter(g => {
    const matchCat = cat === "Hamısı" || g.cat === cat;
    const matchSearch = !search || g.name.toLowerCase().includes(search.toLowerCase()) || g.desc.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const totalMembers = GROUPS.reduce((a,g) => a+g.members, 0);

  return (
    <div style={{minHeight:"100vh",background:"var(--bg)"}}>
      <nav className="navbar">
        <Link href="/" className="nav-logo">DWC<span>.</span>AZ<sub>Community</sub></Link>
        <div className="nav-links">
          {[["/#groups","Qruplar"],["/jobs","İş Elanları"],["/events","Tədbirlər"],["/resources","Resurslar"]].map(([h,l])=>(
            <Link key={h} href={h} className={`nav-link${h==="/#groups"?" active":""}`}>{l}</Link>
          ))}
        </div>
        <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-wa" style={{fontSize:13,padding:"8px 16px"}}>Qoşul</a>
      </nav>

      <div className="page-hero">
        <div className="page-hero-inner">
          <div className="page-hero-badge">💬 {GROUPS.length} Aktiv Qrup</div>
          <h1 className="page-hero-title">Sahənizə uyğun <span>qrupa</span> qoşulun.</h1>
          <p className="page-hero-desc">{totalMembers.toLocaleString()}+ üzv, {GROUPS.length} ixtisaslaşmış qrup — hamısı WhatsApp-da.</p>
        </div>
      </div>

      <div className="section" style={{paddingTop:36}}>
        {/* Search + Filter */}
        <div className="fade-up" style={{marginBottom:28}}>
          <input
            style={{width:"100%",padding:"13px 18px",borderRadius:14,border:"1.5px solid var(--border)",background:"var(--surface)",fontSize:14,outline:"none",marginBottom:14,boxShadow:"var(--shadow-sm)"}}
            placeholder="🔍 Qrup axtar..."
            value={search} onChange={e=>setSearch(e.target.value)}
          />
          <div className="filter-wrap">
            {CATS.map(c=><button key={c} className={`filter-btn${cat===c?" active":""}`} onClick={()=>setCat(c)}>{c}</button>)}
          </div>
        </div>

        {/* Groups Grid */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16}}>
          {filtered.map((g,i) => (
            <div key={g.id} className={`fade-up fade-up-delay-${Math.min(i%3+1,4)}`}
              style={{background:"var(--surface)",borderRadius:24,border:"1px solid var(--border-2)",padding:26,position:"relative",overflow:"hidden",boxShadow:"var(--shadow-sm)",display:"flex",flexDirection:"column",transition:"all var(--transition)"}}
            >
              <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:g.gradient}}/>
              <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:16}}>
                <div style={{width:52,height:52,borderRadius:14,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,background:g.soft,border:`1px solid ${g.border}`}}>{g.emoji}</div>
                {(g as any).hot && <span className="badge badge-hot">🔥 Trend</span>}
              </div>
              <div style={{fontSize:16,fontWeight:800,marginBottom:6,letterSpacing:"-0.01em"}}>{g.name}</div>
              <div style={{fontSize:13,lineHeight:1.58,color:"var(--text-2)",marginBottom:14,flex:1}}>{g.desc}</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:5,marginBottom:18}}>
                {g.tags.map(t=><span key={t} style={{fontSize:11,fontWeight:600,padding:"3px 9px",borderRadius:7,background:g.soft,color:g.accent,border:`1px solid ${g.border}`}}>{t}</span>)}
              </div>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",paddingTop:14,borderTop:"1px solid var(--border-2)"}}>
                <span style={{fontSize:12,fontWeight:600,color:"var(--text-3)",display:"flex",alignItems:"center",gap:5}}>
                  <span style={{width:6,height:6,borderRadius:"50%",background:g.accent,display:"inline-block",boxShadow:`0 0 5px ${g.accent}`}}/>
                  {g.members.toLocaleString()} üzv
                </span>
                <a href={g.link} target="_blank" rel="noopener noreferrer"
                  style={{display:"inline-flex",alignItems:"center",gap:5,background:g.soft,color:g.accent,border:`1.5px solid ${g.border}`,borderRadius:10,padding:"7px 14px",fontSize:12,fontWeight:700,transition:"all 0.2s"}}>
                  Qoşul →
                </a>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{textAlign:"center",padding:"64px 0",color:"var(--text-3)",fontSize:14}}>Nəticə tapılmadı 🔍</div>
        )}

        {/* CTA */}
        <div className="fade-up" style={{marginTop:48,background:"var(--text)",borderRadius:24,padding:"40px 48px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:24,flexWrap:"wrap"}}>
          <div>
            <div style={{fontFamily:"var(--font-display)",fontSize:24,fontWeight:900,color:"#fff",letterSpacing:"-0.02em",marginBottom:6,fontStyle:"normal"}}>Hamısına bir addımda qoşul.</div>
            <div style={{fontSize:14,color:"rgba(255,255,255,0.45)"}}>Bütün {GROUPS.length} qrupa anında giriş. Tamamilə pulsuzdur.</div>
          </div>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-wa" style={{whiteSpace:"nowrap",padding:"14px 28px"}}>WhatsApp-da Aç</a>
        </div>
      </div>

      <footer className="footer container">
        <div className="footer-logo">DWC<span>.</span>AZ</div>
        <span>Bakı 🇦🇿 · 2025</span>
      </footer>
    </div>
  );
}
