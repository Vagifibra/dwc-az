"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { useFadeUp, useNavbarScroll } from "@/components/hooks";
import type { Job } from "@/types";

const MOCK_JOBS: Job[] = [
  { id:"1", title:"Senior SMM Mütəxəssisi", company:"TechStartup AZ", type:"Tam ştat", mode:"Ofis", location:"Bakı", salary:"1 200–1 800 ₼", category:"Marketinq", contact_email:"hr@techstartup.az", status:"active", tags:["Instagram","Meta Ads","Kontent"], created_at: new Date().toISOString() },
  { id:"2", title:"UI/UX Designer", company:"FinTech Solutions", type:"Tam ştat", mode:"Hibrid", location:"Bakı", salary:"1 500–2 500 ₼", category:"Dizayn", contact_email:"hr@fintech.az", status:"active", tags:["Figma","Prototip","B2B"], created_at: new Date().toISOString() },
  { id:"3", title:"Performance Marketing Spec.", company:"E-commerce Brand", type:"Freelance", mode:"Remote", location:"Remote", salary:"Layihə əsaslı", category:"Marketinq", contact_email:"info@ecom.az", status:"active", tags:["Google Ads","Meta","ROI"], created_at: new Date().toISOString() },
  { id:"4", title:"SEO Mütəxəssisi", company:"Media Group AZ", type:"Tam ştat", mode:"Ofis", location:"Bakı", salary:"800–1 200 ₼", category:"SEO", contact_email:"hr@media.az", status:"active", tags:["On-page","Analytics","Content"], created_at: new Date().toISOString() },
  { id:"5", title:"Graphic Designer", company:"Creative Agency", type:"Yarım ştat", mode:"Remote", location:"Remote", salary:"600–900 ₼", category:"Dizayn", contact_email:"info@creative.az", status:"active", tags:["Adobe","Brend","Social"], created_at: new Date().toISOString() },
  { id:"6", title:"Startup Co-founder", company:"Stealth Startup", type:"Equity", mode:"Hibrid", location:"Bakı", salary:"Equity + maaş", category:"Startup", contact_email:"hello@startup.az", status:"active", tags:["React","Node","MVP"], created_at: new Date().toISOString() },
  { id:"7", title:"AI Product Manager", company:"AI Solutions AZ", type:"Tam ştat", mode:"Remote", location:"Remote", salary:"2 000–3 000 ₼", category:"AI", contact_email:"hr@ai.az", status:"active", tags:["ChatGPT","Product","B2B"], created_at: new Date().toISOString() },
  { id:"8", title:"Brand Identity Designer", company:"FMCG Brand", type:"Freelance", mode:"Ofis", location:"Bakı", salary:"Layihə əsaslı", category:"Dizayn", contact_email:"hr@fmcg.az", status:"active", tags:["Logo","Packaging","Adobe"], created_at: new Date().toISOString() },
];

const CAT_COLORS: Record<string, string> = {
  "Marketinq":"#FF6B35","Dizayn":"#A18CD1","SEO":"#F7971E",
  "Startup":"#667EEA","AI":"#4FACFE","Proqramlaşdırma":"#11998E","Digər":"#FC466B",
};

const CATS = ["Hamısı","Marketinq","Dizayn","SEO","Startup","AI"];
const MODES = ["Hamısı","Remote","Ofis","Hibrid"];
const TYPES = ["Hamısı","Tam ştat","Freelance","Yarım ştat","Equity"];

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>(MOCK_JOBS);
  const [cat, setCat] = useState("Hamısı");
  const [mode, setMode] = useState("Hamısı");
  const [type, setType] = useState("Hamısı");
  const [search, setSearch] = useState("");

  useFadeUp();
  useNavbarScroll();

  useEffect(() => {
    const supabase = createClient();
    supabase.from("jobs").select("*").eq("status","active").order("created_at",{ascending:false})
      .then(({data}) => { if (data && data.length > 0) setJobs(data); });
  }, []);

  const filtered = jobs.filter(j => {
    const matchCat = cat === "Hamısı" || j.category === cat;
    const matchMode = mode === "Hamısı" || j.mode === mode;
    const matchType = type === "Hamısı" || j.type === type;
    const matchSearch = !search || j.title.toLowerCase().includes(search.toLowerCase()) || j.company.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchMode && matchType && matchSearch;
  });

  return (
    <div style={{minHeight:"100vh", background:"var(--bg)"}}>
      {/* NAVBAR */}
      <nav className="navbar">
        <Link href="/" className="nav-logo">DWC<span>.</span>AZ<sub>Community</sub></Link>
        <div className="nav-links">
          {[["/#groups","Qruplar"],["/jobs","İş Elanları"],["/events","Tədbirlər"],["/resources","Resurslar"]].map(([h,l])=>(
            <Link key={h} href={h} className={`nav-link${h==="/jobs"?" active":""}`}>{l}</Link>
          ))}
        </div>
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          <Link href="/submit-job" className="btn btn-accent" style={{padding:"8px 16px",fontSize:13}}>+ Elan Yerləşdir</Link>
          <Link href="/auth" className="btn btn-outline" style={{padding:"8px 14px",fontSize:13}}>Giriş</Link>
        </div>
      </nav>

      {/* PAGE HERO */}
      <div className="page-hero">
        <div className="page-hero-inner">
          <div className="page-hero-badge">💼 İş Elanları</div>
          <h1 className="page-hero-title">Karyeranı <span>irəli</span> apar.</h1>
          <p className="page-hero-desc">Hər gün yenilənən vakansiyalar — remote, hibrid, freelance.</p>
        </div>
      </div>

      {/* CONTENT */}
      <div className="section" style={{paddingTop:40}}>
        {/* Search + Filters */}
        <div className="fade-up" style={{marginBottom:28}}>
          <input
            style={{width:"100%",padding:"13px 18px",borderRadius:14,border:"1.5px solid var(--border)",background:"var(--surface)",fontSize:14,outline:"none",marginBottom:16,boxShadow:"var(--shadow-sm)"}}
            placeholder="🔍 Vəzifə və ya şirkət axtar..."
            value={search} onChange={e=>setSearch(e.target.value)}
          />
          <div style={{display:"flex",gap:12,flexWrap:"wrap",alignItems:"center"}}>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <span style={{fontSize:12,fontWeight:700,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:"0.07em"}}>Sahə:</span>
              <div className="filter-wrap">{CATS.map(c=><button key={c} className={`filter-btn${cat===c?" active":""}`} onClick={()=>setCat(c)}>{c}</button>)}</div>
            </div>
          </div>
          <div style={{display:"flex",gap:12,flexWrap:"wrap",alignItems:"center",marginTop:10}}>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <span style={{fontSize:12,fontWeight:700,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:"0.07em"}}>Format:</span>
              <div className="filter-wrap">{MODES.map(m=><button key={m} className={`filter-btn${mode===m?" active":""}`} onClick={()=>setMode(m)}>{m}</button>)}</div>
            </div>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <span style={{fontSize:12,fontWeight:700,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:"0.07em"}}>Növ:</span>
              <div className="filter-wrap">{TYPES.map(t=><button key={t} className={`filter-btn${type===t?" active":""}`} onClick={()=>setType(t)}>{t}</button>)}</div>
            </div>
          </div>
          <div style={{fontSize:13,color:"var(--text-3)",marginTop:14,fontWeight:600}}>{filtered.length} elan tapıldı</div>
        </div>

        {/* Job Cards */}
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {filtered.map((j,i)=>{
            const color = CAT_COLORS[j.category] || "#FF6B35";
            return (
              <Link href={`/jobs/${j.id}`} key={j.id}
                className={`card fade-up fade-up-delay-${Math.min(i%4+1,4)}`}
                style={{"--card-accent":color} as any}
              >
                <div style={{display:"flex",alignItems:"center",gap:18,padding:"20px 24px"}}>
                  {/* Icon */}
                  <div style={{width:52,height:52,minWidth:52,borderRadius:14,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:900,color:"#fff",background:color,letterSpacing:"-0.02em",flexShrink:0}}>
                    {j.category.slice(0,2).toUpperCase()}
                  </div>
                  {/* Body */}
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontSize:15,fontWeight:800,letterSpacing:"-0.01em",marginBottom:3}}>{j.title}</div>
                    <div style={{fontSize:13,color:"var(--text-2)",marginBottom:8}}>{j.company}</div>
                    <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
                      {j.tags?.slice(0,3).map(t=><span key={t} style={{fontSize:11,fontWeight:600,padding:"3px 8px",borderRadius:6,background:"rgba(26,26,46,0.05)",color:"var(--text-2)"}}>{t}</span>)}
                    </div>
                  </div>
                  {/* Right */}
                  <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:8,flexShrink:0}}>
                    <div style={{fontFamily:"var(--font-display)",fontSize:15,fontWeight:900,color:"var(--text)",fontStyle:"normal"}}>{j.salary}</div>
                    <div style={{display:"flex",gap:5,flexWrap:"wrap",justifyContent:"flex-end"}}>
                      <span className={`badge badge-${j.mode?.toLowerCase()}`}>{j.mode}</span>
                      <span className="badge" style={{background:"rgba(26,26,46,0.06)",color:"var(--text-2)"}}>{j.type}</span>
                    </div>
                    <div style={{fontSize:11,color:"var(--text-3)",fontWeight:500}}>{new Date(j.created_at).toLocaleDateString("az")}</div>
                  </div>
                </div>
              </Link>
            );
          })}
          {filtered.length === 0 && (
            <div style={{textAlign:"center",padding:"64px 0",color:"var(--text-3)",fontSize:14}}>
              Bu filtrdə elan tapılmadı 🔍
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="fade-up" style={{marginTop:48,background:"var(--text)",borderRadius:24,padding:"40px 48px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:24,flexWrap:"wrap"}}>
          <div>
            <div style={{fontFamily:"var(--font-display)",fontSize:24,fontWeight:900,color:"#fff",letterSpacing:"-0.02em",marginBottom:6,fontStyle:"normal"}}>Vakansiya yerləşdir.</div>
            <div style={{fontSize:14,color:"rgba(255,255,255,0.45)"}}>Admin təsdiqindən sonra yayımlanır. Tamamilə pulsuzdur.</div>
          </div>
          <Link href="/submit-job" className="btn btn-accent" style={{whiteSpace:"nowrap"}}>Elan Yerləşdir →</Link>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="footer container">
        <div className="footer-logo">DWC<span>.</span>AZ</div>
        <div style={{display:"flex",gap:20}}><Link href="/jobs" style={{color:"var(--text-3)",fontWeight:500}}>İş Elanları</Link><Link href="/events" style={{color:"var(--text-3)",fontWeight:500}}>Tədbirlər</Link><Link href="/resources" style={{color:"var(--text-3)",fontWeight:500}}>Resurslar</Link></div>
        <span>Bakı 🇦🇿 · 2025</span>
      </footer>
    </div>
  );
}
