import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

const MOCK_JOBS: Record<string, any> = {
  "1": { id:"1", title:"Senior SMM Mütəxəssisi", company:"TechStartup AZ", type:"Tam ştat", mode:"Ofis", location:"Bakı", salary:"1 200–1 800 ₼", category:"Marketinq", contact_email:"hr@techstartup.az", status:"active", tags:["Instagram","Meta Ads","Kontent","SMM"], description:"Şirkətimizin sosial media strategiyasını hazırlayacaq, Instagram, LinkedIn və TikTok kanallarını idarə edəcək senior SMM mütəxəssisi axtarıram.\n\nMəsuliyyətlər:\n• Aylıq kontent təqvimi hazırlamaq\n• Meta Ads kampaniyaları idarə etmək\n• KPI hesabatları təqdim etmək\n• Kreativ komanda ilə əməkdaşlıq\n\nTələblər:\n• 3+ il SMM təcrübəsi\n• Meta Business Suite bilikləri\n• Azərbaycan dili mükəmməl\n• Portfolio mütləqdir", created_at: new Date().toISOString() },
  "2": { id:"2", title:"UI/UX Designer", company:"FinTech Solutions", type:"Tam ştat", mode:"Hibrid", location:"Bakı", salary:"1 500–2 500 ₼", category:"Dizayn", contact_email:"hr@fintech.az", status:"active", tags:["Figma","Prototip","B2B","Research"], description:"Maliyyə tətbiqimiz üçün UI/UX dizayner axtarırıq.\n\nMəsuliyyətlər:\n• İstifadəçi tədqiqatı aparmaq\n• Figma-da prototip hazırlamaq\n• Developer-lərlə əməkdaşlıq\n• Dizayn sistemi yaratmaq\n\nTələblər:\n• 2+ il məhsul dizaynı təcrübəsi\n• Figma Pro səviyyəsi\n• B2B məhsul təcrübəsi üstünlük", created_at: new Date().toISOString() },
};

const CAT_COLORS: Record<string, string> = {
  "Marketinq":"#FF6B35","Dizayn":"#A18CD1","SEO":"#F7971E",
  "Startup":"#667EEA","AI":"#4FACFE","Proqramlaşdırma":"#11998E","Digər":"#FC466B",
};

export default async function JobDetailPage({ params }: { params: { id: string } }) {
  let job = MOCK_JOBS[params.id];

  // Supabase-dən yüklə
  try {
    const supabase = createClient();
    const { data } = await supabase.from("jobs").select("*").eq("id", params.id).eq("status","active").single();
    if (data) job = data;
  } catch {}

  if (!job) {
    return (
      <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"var(--bg)"}}>
        <div style={{textAlign:"center"}}>
          <div style={{fontSize:48,marginBottom:16}}>🔍</div>
          <h1 style={{fontFamily:"var(--font-display)",fontSize:24,fontWeight:900,marginBottom:8,fontStyle:"normal"}}>Elan tapılmadı</h1>
          <Link href="/jobs" style={{color:"var(--accent)",fontWeight:700}}>← Bütün elanlara qayıt</Link>
        </div>
      </div>
    );
  }

  const color = CAT_COLORS[job.category] || "#FF6B35";
  const paragraphs = job.description?.split("\n") || [];

  return (
    <div style={{minHeight:"100vh",background:"var(--bg)"}}>
      {/* NAVBAR */}
      <nav className="navbar">
        <Link href="/" className="nav-logo">DWC<span>.</span>AZ<sub>Community</sub></Link>
        <div className="nav-links">
          {[["/#groups","Qruplar"],["/jobs","İş Elanları"],["/events","Tədbirlər"],["/resources","Resurslar"]].map(([h,l])=>(
            <Link key={h} href={h} className="nav-link">{l}</Link>
          ))}
        </div>
        <Link href="/auth" className="btn btn-outline" style={{padding:"8px 14px",fontSize:13}}>Giriş</Link>
      </nav>

      <div style={{maxWidth:1180,margin:"0 auto",padding:"48px 48px 80px",display:"grid",gridTemplateColumns:"1fr 340px",gap:32,alignItems:"start"}}>
        {/* LEFT — Main Content */}
        <div>
          {/* Breadcrumb */}
          <div style={{display:"flex",alignItems:"center",gap:8,fontSize:13,color:"var(--text-3)",marginBottom:24}}>
            <Link href="/jobs" style={{color:"var(--text-3)",fontWeight:600}}>İş Elanları</Link>
            <span>›</span>
            <span style={{color:"var(--text-2)"}}>{job.title}</span>
          </div>

          {/* Header */}
          <div style={{background:"var(--surface)",borderRadius:24,padding:"32px",border:"1px solid var(--border-2)",marginBottom:20,boxShadow:"var(--shadow-sm)"}}>
            <div style={{display:"flex",alignItems:"flex-start",gap:18,marginBottom:24}}>
              <div style={{width:60,height:60,borderRadius:16,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:900,color:"#fff",background:color,flexShrink:0}}>
                {job.category.slice(0,2).toUpperCase()}
              </div>
              <div>
                <h1 style={{fontFamily:"var(--font-display)",fontSize:"clamp(22px,3vw,30px)",fontWeight:900,letterSpacing:"-0.02em",marginBottom:4,fontStyle:"normal"}}>{job.title}</h1>
                <div style={{fontSize:15,color:"var(--text-2)",fontWeight:500}}>{job.company}</div>
              </div>
            </div>

            {/* Meta */}
            <div style={{display:"flex",flexWrap:"wrap",gap:10,marginBottom:20}}>
              <MetaChip icon="📍" label={job.location||"Bakı"} />
              <MetaChip icon="💰" label={job.salary} />
              <MetaChip icon="⏰" label={job.type} />
              <MetaChip icon="🏠" label={job.mode} />
              <MetaChip icon="📁" label={job.category} />
            </div>

            {/* Tags */}
            <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
              {job.tags?.map((t: string) => (
                <span key={t} style={{fontSize:12,fontWeight:600,padding:"4px 10px",borderRadius:8,background:`${color}14`,color:color,border:`1px solid ${color}28`}}>{t}</span>
              ))}
            </div>
          </div>

          {/* Description */}
          <div style={{background:"var(--surface)",borderRadius:24,padding:"32px",border:"1px solid var(--border-2)",boxShadow:"var(--shadow-sm)"}}>
            <h2 style={{fontFamily:"var(--font-display)",fontSize:20,fontWeight:900,marginBottom:20,letterSpacing:"-0.01em",fontStyle:"normal"}}>Elan haqqında</h2>
            <div style={{fontSize:14,lineHeight:1.75,color:"var(--text-2)"}}>
              {paragraphs.map((p: string, i: number) => (
                p.trim() === "" ? <br key={i}/> :
                p.startsWith("•") ? (
                  <div key={i} style={{display:"flex",gap:8,marginBottom:6}}>
                    <span style={{color:color,fontWeight:700,flexShrink:0}}>•</span>
                    <span>{p.slice(1).trim()}</span>
                  </div>
                ) : (
                  <p key={i} style={{marginBottom:8,fontWeight:p.endsWith(":") ? 700 : 400, color: p.endsWith(":") ? "var(--text)" : "var(--text-2)"}}>{p}</p>
                )
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT — Sidebar */}
        <div style={{position:"sticky",top:80}}>
          {/* Apply Card */}
          <div style={{background:"var(--surface)",borderRadius:24,padding:28,border:"1px solid var(--border-2)",boxShadow:"var(--shadow-sm)",marginBottom:16}}>
            <div style={{fontFamily:"var(--font-display)",fontSize:22,fontWeight:900,letterSpacing:"-0.02em",marginBottom:4,fontStyle:"normal"}}>{job.salary}</div>
            <div style={{fontSize:13,color:"var(--text-3)",marginBottom:20}}>Əmək haqqı</div>

            <a href={`mailto:${job.contact_email}?subject=Müraciət: ${job.title}`}
              className="btn btn-accent"
              style={{width:"100%",marginBottom:10,justifyContent:"center"}}
            >
              Müraciət et →
            </a>
            <div style={{fontSize:11,color:"var(--text-3)",textAlign:"center"}}>
              {job.contact_email}
            </div>
          </div>

          {/* Info Card */}
          <div style={{background:"var(--surface)",borderRadius:20,padding:24,border:"1px solid var(--border-2)",boxShadow:"var(--shadow-sm)",marginBottom:16}}>
            <div style={{fontSize:13,fontWeight:700,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:14}}>Detallar</div>
            {[["Şirkət",job.company],["Format",job.mode],["İş növü",job.type],["Sahə",job.category],["Yerləşdirildi",new Date(job.created_at).toLocaleDateString("az")]].map(([k,v])=>(
              <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"10px 0",borderBottom:"1px solid var(--border-2)",fontSize:13}}>
                <span style={{color:"var(--text-3)",fontWeight:500}}>{k}</span>
                <span style={{fontWeight:700}}>{v}</span>
              </div>
            ))}
          </div>

          {/* Share */}
          <div style={{background:"var(--accent-soft)",borderRadius:16,padding:20,border:"1px solid var(--accent-border)"}}>
            <div style={{fontSize:13,fontWeight:700,color:"var(--accent)",marginBottom:8}}>Bu elanı paylaş</div>
            <div style={{fontSize:12,color:"var(--text-2)",marginBottom:12}}>Tanışlarınıza göndərin — bəlkə onlara uyğundur.</div>
            <button
              className="btn btn-outline"
              style={{width:"100%",fontSize:13,justifyContent:"center"}}
              onClick={() => navigator.clipboard?.writeText(window.location.href)}
            >
              🔗 Linki kopyala
            </button>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="footer container">
        <div className="footer-logo">DWC<span>.</span>AZ</div>
        <Link href="/jobs" style={{color:"var(--text-3)",fontWeight:500}}>← Bütün elanlara qayıt</Link>
        <span>Bakı 🇦🇿 · 2025</span>
      </footer>
    </div>
  );
}

function MetaChip({ icon, label }: { icon: string; label: string }) {
  return (
    <div style={{display:"inline-flex",alignItems:"center",gap:5,padding:"6px 12px",borderRadius:9,background:"rgba(26,26,46,0.05)",fontSize:13,fontWeight:600,color:"var(--text-2)"}}>
      <span>{icon}</span><span>{label}</span>
    </div>
  );
}
