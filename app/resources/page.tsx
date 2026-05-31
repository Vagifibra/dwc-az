"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { useFadeUp, useNavbarScroll } from "@/components/hooks";

const MOCK_RESOURCES = [
  { id:"1", title:"Marketinq Strategiyası Şablonu 2025", description:"Hazır marketinq planı strukturu. Excel + PDF formatında.", category:"Marketinq", emoji:"📘", downloads:142, file_url:"#", file_size:"2.4 MB", created_at: new Date().toISOString() },
  { id:"2", title:"Figma UI Kit — AZ", description:"Azərbaycan brendləri üçün hazır komponent sistemi.", category:"Dizayn", emoji:"🎨", downloads:89, file_url:"#", file_size:"18 MB", created_at: new Date().toISOString() },
  { id:"3", title:"SEO Audit Checklist", description:"100 maddəlik tam SEO yoxlama siyahısı.", category:"SEO", emoji:"📊", downloads:203, file_url:"#", file_size:"0.8 MB", created_at: new Date().toISOString() },
  { id:"4", title:"AI Prompts Kitabçası", description:"Marketoloji üçün 50+ hazır ChatGPT promptu.", category:"AI", emoji:"🤖", downloads:317, file_url:"#", file_size:"1.2 MB", created_at: new Date().toISOString() },
  { id:"5", title:"Startup Pitch Deck Template", description:"İnvestorlara hazır pitch strukturu — 12 slide.", category:"Startup", emoji:"🚀", downloads:76, file_url:"#", file_size:"5.6 MB", created_at: new Date().toISOString() },
  { id:"6", title:"SMM Kontent Təqvimi", description:"30 günlük hazır post planı + caption şablonları.", category:"Marketinq", emoji:"📱", downloads:188, file_url:"#", file_size:"1.5 MB", created_at: new Date().toISOString() },
  { id:"7", title:"Brand Identity Checklist", description:"Brend kimliyi yaratmaq üçün addım-addım bələdçi.", category:"Dizayn", emoji:"🎯", downloads:94, file_url:"#", file_size:"0.6 MB", created_at: new Date().toISOString() },
  { id:"8", title:"Google Ads Başlanğıc Bələdçisi", description:"Sıfırdan Google Ads kampaniyası qurmaq üçün praktik guide.", category:"Marketinq", emoji:"📢", downloads:156, file_url:"#", file_size:"3.2 MB", created_at: new Date().toISOString() },
];

const CAT_COLORS: Record<string, { color:string; soft:string; border:string }> = {
  "Marketinq": { color:"#FF6B35", soft:"rgba(255,107,53,0.09)", border:"rgba(255,107,53,0.2)" },
  "Dizayn":    { color:"#A18CD1", soft:"rgba(161,140,209,0.09)", border:"rgba(161,140,209,0.2)" },
  "SEO":       { color:"#F7971E", soft:"rgba(247,151,30,0.09)", border:"rgba(247,151,30,0.2)" },
  "AI":        { color:"#4FACFE", soft:"rgba(79,172,254,0.09)", border:"rgba(79,172,254,0.2)" },
  "Startup":   { color:"#667EEA", soft:"rgba(102,126,234,0.09)", border:"rgba(102,126,234,0.2)" },
};

const CATS = ["Hamısı","Marketinq","Dizayn","SEO","AI","Startup"];

export default function ResourcesPage() {
  const [resources, setResources] = useState(MOCK_RESOURCES);
  const [cat, setCat] = useState("Hamısı");
  const [search, setSearch] = useState("");
  const [downloading, setDownloading] = useState<string|null>(null);
  useFadeUp(); useNavbarScroll();

  useEffect(() => {
    const supabase = createClient();
    supabase.from("resources").select("*").order("created_at",{ascending:false})
      .then(({data}) => { if (data && data.length > 0) setResources(data); });
  }, []);

  const filtered = resources.filter(r => {
    const matchCat = cat === "Hamısı" || r.category === cat;
    const matchSearch = !search || r.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  async function handleDownload(r: typeof MOCK_RESOURCES[0]) {
    setDownloading(r.id);
    if (r.file_url && r.file_url !== "#") {
      window.open(r.file_url, "_blank");
    }
    // Update download count
    try {
      const supabase = createClient();
      await supabase.from("resources").update({ downloads: (r.downloads||0)+1 }).eq("id", r.id);
      setResources(rs => rs.map(x => x.id===r.id ? {...x, downloads:(x.downloads||0)+1} : x));
    } catch {}
    setTimeout(() => setDownloading(null), 800);
  }

  const totalDownloads = resources.reduce((a,r) => a+(r.downloads||0), 0);

  return (
    <div style={{minHeight:"100vh",background:"var(--bg)"}}>
      <nav className="navbar">
        <Link href="/" className="nav-logo">DWC<span>.</span>AZ<sub>Community</sub></Link>
        <div className="nav-links">
          {[["/#groups","Qruplar"],["/jobs","İş Elanları"],["/events","Tədbirlər"],["/resources","Resurslar"]].map(([h,l])=>(
            <Link key={h} href={h} className={`nav-link${h==="/resources"?" active":""}`}>{l}</Link>
          ))}
        </div>
        <Link href="/auth" className="btn btn-outline" style={{padding:"8px 14px",fontSize:13}}>Giriş</Link>
      </nav>

      <div className="page-hero">
        <div className="page-hero-inner">
          <div className="page-hero-badge">📚 Resurslar</div>
          <h1 className="page-hero-title">Community tərəfindən <span>hazırlanmış.</span></h1>
          <p className="page-hero-desc">Şablonlar, checklist-lər, bələdçilər — {totalDownloads}+ yükləmə. Hamısı pulsuzdur.</p>
        </div>
      </div>

      <div className="section" style={{paddingTop:36}}>
        {/* Stats bar */}
        <div className="fade-up" style={{display:"flex",gap:16,marginBottom:28,flexWrap:"wrap"}}>
          {[
            {n:resources.length, l:"Resurs"},
            {n:totalDownloads+"+", l:"Yükləmə"},
            {n:CATS.length-1, l:"Kateqoriya"},
          ].map(s=>(
            <div key={s.l} style={{background:"var(--surface)",borderRadius:14,padding:"14px 20px",border:"1px solid var(--border-2)",display:"flex",alignItems:"center",gap:10}}>
              <span style={{fontFamily:"var(--font-display)",fontSize:24,fontWeight:900,fontStyle:"normal"}}>{s.n}</span>
              <span style={{fontSize:12,color:"var(--text-3)",fontWeight:600}}>{s.l}</span>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="fade-up" style={{marginBottom:24}}>
          <input
            style={{width:"100%",padding:"13px 18px",borderRadius:14,border:"1.5px solid var(--border)",background:"var(--surface)",fontSize:14,outline:"none",marginBottom:14,boxShadow:"var(--shadow-sm)"}}
            placeholder="🔍 Resurs axtar..."
            value={search} onChange={e=>setSearch(e.target.value)}
          />
          <div className="filter-wrap">
            {CATS.map(c=><button key={c} className={`filter-btn${cat===c?" active":""}`} onClick={()=>setCat(c)}>{c}</button>)}
          </div>
        </div>

        {/* Resources Grid */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14}}>
          {filtered.map((r,i) => {
            const cc = CAT_COLORS[r.category] || CAT_COLORS["Marketinq"];
            return (
              <div key={r.id} className={`fade-up fade-up-delay-${Math.min(i%4+1,4)}`}
                style={{background:"var(--surface)",borderRadius:20,padding:22,border:"1px solid var(--border-2)",boxShadow:"var(--shadow-sm)",display:"flex",flexDirection:"column",gap:10,transition:"all var(--transition)",cursor:"pointer"}}
              >
                {/* Icon */}
                <div style={{width:52,height:52,borderRadius:14,background:cc.soft,border:`1px solid ${cc.border}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24}}>{r.emoji}</div>
                {/* Cat */}
                <span style={{fontSize:10,fontWeight:700,letterSpacing:"0.08em",textTransform:"uppercase",color:cc.color,background:cc.soft,padding:"3px 8px",borderRadius:6,display:"inline-block",width:"fit-content"}}>{r.category}</span>
                {/* Title */}
                <div style={{fontSize:14,fontWeight:800,letterSpacing:"-0.01em",lineHeight:1.3}}>{r.title}</div>
                {/* Desc */}
                <div style={{fontSize:12,color:"var(--text-2)",lineHeight:1.5,flex:1}}>{r.description}</div>
                {/* Meta */}
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginTop:4}}>
                  <span style={{fontSize:11,color:"var(--text-3)",fontWeight:500}}>⬇️ {r.downloads} · {r.file_size}</span>
                </div>
                {/* Download btn */}
                <button
                  onClick={()=>handleDownload(r)}
                  style={{width:"100%",padding:"9px",borderRadius:10,border:`1.5px solid ${cc.border}`,background:downloading===r.id?cc.soft:"transparent",color:cc.color,fontSize:12,fontWeight:700,cursor:"pointer",transition:"all 0.2s"}}
                >
                  {downloading===r.id ? "Yüklənir..." : "📥 Yüklə"}
                </button>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div style={{textAlign:"center",padding:"64px 0",color:"var(--text-3)",fontSize:14}}>Nəticə tapılmadı 🔍</div>
        )}

        {/* Contribute CTA */}
        <div className="fade-up" style={{marginTop:48,background:"var(--text)",borderRadius:24,padding:"40px 48px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:24,flexWrap:"wrap"}}>
          <div>
            <div style={{fontFamily:"var(--font-display)",fontSize:24,fontWeight:900,color:"#fff",letterSpacing:"-0.02em",marginBottom:6,fontStyle:"normal"}}>Öz resursunu paylaş.</div>
            <div style={{fontSize:14,color:"rgba(255,255,255,0.45)"}}>Community-yə faydalı bir resursunuz var? Admin təsdiqi ilə yerləşdirin.</div>
          </div>
          <Link href="/auth" className="btn btn-accent" style={{whiteSpace:"nowrap",padding:"14px 28px"}}>Resurs Göndər →</Link>
        </div>
      </div>

      <footer className="footer container">
        <div className="footer-logo">DWC<span>.</span>AZ</div>
        <div style={{display:"flex",gap:20}}>
          <Link href="/jobs" style={{color:"var(--text-3)",fontWeight:500}}>İş Elanları</Link>
          <Link href="/events" style={{color:"var(--text-3)",fontWeight:500}}>Tədbirlər</Link>
        </div>
        <span>Bakı 🇦🇿 · 2025</span>
      </footer>
    </div>
  );
}
