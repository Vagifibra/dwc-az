import Link from "next/link";

const GROUPS = [
  { id:"marketing", name:"Marketinq", emoji:"📣", gradient:"linear-gradient(135deg,#FF6B35,#F7931E)", soft:"rgba(255,107,53,0.09)", border:"rgba(255,107,53,0.2)", accent:"#FF6B35", members:320, desc:"Rəqəmsal marketinq strategiyaları, kampaniya idarəetməsi və brend inkişafı.", tags:["SMM","Brend","Kampaniya"], link:"https://chat.whatsapp.com/ImIEhN8ACQgFoK5JeGyT2n?mode=gi_t" },
  { id:"startup", name:"Startup", emoji:"🚀", gradient:"linear-gradient(135deg,#667EEA,#764BA2)", soft:"rgba(102,126,234,0.09)", border:"rgba(102,126,234,0.2)", accent:"#667EEA", members:180, desc:"Startap ideyaları, investisiya imkanları, founder networkü və MVP prosesi.", tags:["Biznes","İnvestisiya","MVP"], link:"https://chat.whatsapp.com/CWQKJxhnsXg49i53zhHHnB?mode=gi_t" },
  { id:"ads", name:"Reklamlar", emoji:"📢", gradient:"linear-gradient(135deg,#F953C6,#B91D73)", soft:"rgba(249,83,198,0.09)", border:"rgba(249,83,198,0.2)", accent:"#F953C6", members:240, desc:"Meta Ads, Google Ads, performans marketinqi və ödənişli reklam kampaniyaları.", tags:["Meta Ads","Google Ads","PPC"], link:"https://chat.whatsapp.com/LeYfJCXwxCs6HQxmyA9boR?mode=gi_t" },
  { id:"vacancy", name:"İş Elanları", emoji:"💼", gradient:"linear-gradient(135deg,#11998E,#38EF7D)", soft:"rgba(17,153,142,0.09)", border:"rgba(17,153,142,0.2)", accent:"#11998E", members:280, desc:"IT, dizayn və marketinq sahəsindəki ən son vakansiya və freelance imkanları.", tags:["Vakansiya","Remote","Freelance"], link:"https://chat.whatsapp.com/LuRvQVmL4ka3AZTNVoIP8R?mode=gi_t", hot:true },
  { id:"ai", name:"Süni İntelekt", emoji:"🤖", gradient:"linear-gradient(135deg,#4FACFE,#00F2FE)", soft:"rgba(79,172,254,0.09)", border:"rgba(79,172,254,0.2)", accent:"#4FACFE", members:195, desc:"AI alətləri, ChatGPT, Midjourney, avtomatlaşdırma və gələcək texnologiyalar.", tags:["ChatGPT","Midjourney","AI"], link:"https://chat.whatsapp.com/HOZLRz633RKLEvNiNlE8J8?mode=gi_t", hot:true },
  { id:"graphic", name:"Qrafik Dizayn", emoji:"🎨", gradient:"linear-gradient(135deg,#A18CD1,#FBC2EB)", soft:"rgba(161,140,209,0.09)", border:"rgba(161,140,209,0.2)", accent:"#A18CD1", members:210, desc:"Logo dizaynı, illüstrasiya, brend identity və vizual kommunikasiya.", tags:["Logo","İllüstrasiya","Adobe"], link:"https://chat.whatsapp.com/GqRUCVKUiEn1dLf67VIa5O?mode=gi_t" },
];

const WA_LINK = "https://chat.whatsapp.com/BNnTlyT8btR4ZhxKNMc6FN";

export default function HomePage() {
  return (
    <main style={{ minHeight:"100vh", background:"#F7F5F2", fontFamily:"'Plus Jakarta Sans',sans-serif" }}>

      {/* NAV */}
      <nav style={{ position:"sticky", top:0, zIndex:100, background:"rgba(247,245,242,0.92)", backdropFilter:"blur(20px)", borderBottom:"1px solid rgba(26,26,46,0.08)", padding:"0 48px", display:"flex", alignItems:"center", justifyContent:"space-between", height:66 }}>
        <div style={{ fontFamily:"'Fraunces',serif", fontSize:20, fontWeight:900, color:"#1A1A2E", letterSpacing:"-0.02em" }}>
          DWC<span style={{ color:"#FF6B35" }}>.</span>AZ
          <span style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontSize:10, fontWeight:600, letterSpacing:"0.1em", color:"rgba(26,26,46,0.32)", textTransform:"uppercase", marginLeft:7 }}>Community</span>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <Link className="nav-link-item" href="/jobs" style={{ padding:"7px 12px", borderRadius:10, fontSize:13, fontWeight:600, color:"rgba(26,26,46,0.55)", transition:"all 0.15s" }}>İş Elanları</Link>
          <Link className="nav-link-item" href="/events" style={{ padding:"7px 12px", borderRadius:10, fontSize:13, fontWeight:600, color:"rgba(26,26,46,0.55)", transition:"all 0.15s" }}>Tədbirlər</Link>
          <Link href="/auth" style={{ padding:"8px 14px", borderRadius:10, fontSize:13, fontWeight:600, color:"#1A1A2E", background:"rgba(26,26,46,0.07)" }}>Giriş</Link>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
            style={{ display:"inline-flex", alignItems:"center", gap:7, background:"#25D366", color:"#fff", padding:"8px 16px", borderRadius:100, fontSize:13, fontWeight:600, boxShadow:"0 4px 14px rgba(37,211,102,0.28)" }}>
            Qoşul
          </a>
        </div>
      </nav>

      {/* HERO */}
      <div style={{ maxWidth:1180, margin:"0 auto", padding:"72px 48px 64px", display:"grid", gridTemplateColumns:"1.1fr 0.9fr", gap:60, alignItems:"center" }}>
        <div>
          <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(255,107,53,0.1)", border:"1px solid rgba(255,107,53,0.2)", color:"#FF6B35", padding:"5px 14px 5px 8px", borderRadius:100, fontSize:12, fontWeight:600, letterSpacing:"0.04em", marginBottom:22 }}>
            <div style={{ width:18, height:18, borderRadius:"50%", background:"rgba(255,107,53,0.15)", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <div className="live-pulse" style={{ width:7, height:7, borderRadius:"50%", background:"#FF6B35" }} />
            </div>
            Azərbaycanda #1 Kreativ Community
          </div>
          <h1 style={{ fontFamily:"'Fraunces',serif", fontSize:"clamp(42px,5vw,66px)", fontWeight:900, lineHeight:1.04, letterSpacing:"-0.03em", marginBottom:18, color:"#1A1A2E" }}>
            Böyü, öyrən,<br />
            <em style={{ fontStyle:"italic", color:"#FF6B35" }}>birləş.</em>
          </h1>
          <p style={{ fontSize:16, lineHeight:1.65, color:"rgba(26,26,46,0.52)", maxWidth:420, marginBottom:36 }}>
            Marketinq, dizayn, startup və AI sahəsindəki 1 000+ peşəkar bir arada. Azərbaycanın ən aktiv WhatsApp community-si.
          </p>
          <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
            <a className="btn-dark" href={WA_LINK} target="_blank" rel="noopener noreferrer"
              style={{ display:"inline-flex", alignItems:"center", gap:8, background:"#1A1A2E", color:"#fff", padding:"13px 22px", borderRadius:14, fontSize:14, fontWeight:700, transition:"all 0.2s" }}>
              Qoşul — Pulsuzdur
            </a>
            <Link href="/jobs"
              style={{ display:"inline-flex", alignItems:"center", gap:8, background:"transparent", color:"#1A1A2E", padding:"13px 22px", borderRadius:14, fontSize:14, fontWeight:600, border:"1.5px solid rgba(26,26,46,0.15)" }}>
              İş elanlarına bax →
            </Link>
          </div>
        </div>

        {/* STATS */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
          {[
            { n:"1 000+", l:"Aktiv üzv", c:"#FF6B35" },
            { n:"9", l:"Qrup", c:"#667EEA" },
            { n:"50+", l:"Tədbirlər", c:"#11998E" },
            { n:"200+", l:"İş elanı", c:"#F7971E" },
          ].map(s => (
            <div key={s.l} style={{ background:"#fff", borderRadius:20, padding:22, border:"1px solid rgba(26,26,46,0.06)", borderTop:`3px solid ${s.c}`, boxShadow:"0 2px 14px rgba(26,26,46,0.05)" }}>
              <div style={{ fontFamily:"'Fraunces',serif", fontSize:38, fontWeight:900, lineHeight:1, letterSpacing:"-0.03em", marginBottom:5 }}>{s.n}</div>
              <div style={{ fontSize:12, color:"rgba(26,26,46,0.4)", fontWeight:500 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* GROUPS */}
      <div style={{ maxWidth:1180, margin:"0 auto", padding:"0 48px 80px" }}>
        <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", marginBottom:28 }}>
          <div>
            <div style={{ fontFamily:"'Fraunces',serif", fontSize:28, fontWeight:900, letterSpacing:"-0.02em" }}>Qruplar</div>
            <div style={{ fontSize:14, color:"rgba(26,26,46,0.45)", marginTop:4 }}>9 aktiv sahə topluluğu</div>
          </div>
          <Link href="/groups" style={{ fontSize:13, fontWeight:700, color:"#FF6B35" }}>Hamısına bax →</Link>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14 }}>
          {GROUPS.map(c => (
            <div key={c.id} className="card" style={{ background:"#fff", borderRadius:22, border:"1px solid rgba(26,26,46,0.07)", padding:26, position:"relative", overflow:"hidden", boxShadow:"0 2px 12px rgba(26,26,46,0.04)", display:"flex", flexDirection:"column" }}>
              <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:c.gradient }} />
              <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:16 }}>
                <div style={{ width:52, height:52, borderRadius:14, display:"flex", alignItems:"center", justifyContent:"center", fontSize:24, background:c.soft, border:`1px solid ${c.border}` }}>{c.emoji}</div>
                {c.hot && <div style={{ background:"rgba(255,107,53,0.1)", color:"#FF6B35", padding:"3px 9px", borderRadius:100, fontSize:10, fontWeight:700 }}>🔥 Trend</div>}
              </div>
              <div style={{ fontSize:16, fontWeight:800, marginBottom:6 }}>{c.name}</div>
              <div style={{ fontSize:13, lineHeight:1.58, color:"rgba(26,26,46,0.48)", marginBottom:14, flex:1 }}>{c.desc}</div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:5, marginBottom:18 }}>
                {c.tags.map(t => <span key={t} style={{ fontSize:11, fontWeight:600, padding:"3px 9px", borderRadius:7, background:c.soft, color:c.accent, border:`1px solid ${c.border}` }}>{t}</span>)}
              </div>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", paddingTop:14, borderTop:"1px solid rgba(26,26,46,0.06)" }}>
                <span style={{ fontSize:12, fontWeight:600, color:"rgba(26,26,46,0.36)", display:"flex", alignItems:"center", gap:5 }}>
                  <span style={{ width:6, height:6, borderRadius:"50%", background:c.accent, display:"inline-block" }} />
                  {c.members.toLocaleString()} üzv
                </span>
                <a className="join-btn" href={c.link} target="_blank" rel="noopener noreferrer"
                  style={{ display:"inline-flex", alignItems:"center", gap:5, background:c.soft, color:c.accent, border:`1.5px solid ${c.border}`, borderRadius:10, padding:"7px 14px", fontSize:12, fontWeight:700, transition:"all 0.2s" }}>
                  Qoşul
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ maxWidth:1180, margin:"0 auto", padding:"0 48px 80px" }}>
        <div style={{ background:"#1A1A2E", borderRadius:28, padding:"56px 64px", display:"flex", alignItems:"center", justifyContent:"space-between", gap:40, flexWrap:"wrap", position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", right:-60, top:-60, width:280, height:280, borderRadius:"50%", background:"linear-gradient(135deg,rgba(255,107,53,0.25),rgba(102,126,234,0.15))", filter:"blur(60px)", pointerEvents:"none" }} />
          <div style={{ position:"relative" }}>
            <div style={{ fontSize:10, fontWeight:700, letterSpacing:"0.12em", textTransform:"uppercase", color:"rgba(255,255,255,0.3)", marginBottom:10 }}>Ümumi Community</div>
            <div style={{ fontFamily:"'Fraunces',serif", fontSize:36, fontWeight:900, color:"#fff", letterSpacing:"-0.03em", lineHeight:1.1, marginBottom:8 }}>
              Hamısına <em style={{ fontStyle:"italic", color:"#FF6B35" }}>bir</em> addımda qoşul.
            </div>
            <div style={{ fontSize:14, color:"rgba(255,255,255,0.4)" }}>Bütün 9 qrupa anında giriş. Tamamilə pulsuzdur.</div>
          </div>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
            style={{ position:"relative", display:"inline-flex", alignItems:"center", gap:10, background:"#25D366", color:"#fff", padding:"15px 30px", borderRadius:16, fontSize:14, fontWeight:700, boxShadow:"0 8px 28px rgba(37,211,102,0.3)", whiteSpace:"nowrap" }}>
            WhatsApp-da Aç
          </a>
        </div>
      </div>

      {/* FOOTER */}
      <footer style={{ borderTop:"1px solid rgba(26,26,46,0.08)", padding:"28px 48px", display:"flex", alignItems:"center", justifyContent:"space-between", fontSize:13, color:"rgba(26,26,46,0.35)", flexWrap:"wrap", gap:12 }}>
        <div style={{ fontFamily:"'Fraunces',serif", fontWeight:900, fontSize:16, color:"#1A1A2E" }}>DWC<span style={{ color:"#FF6B35" }}>.</span>AZ</div>
        <div style={{ display:"flex", gap:20 }}>
          <Link href="/jobs" style={{ color:"rgba(26,26,46,0.4)", fontWeight:500 }}>İş Elanları</Link>
          <Link href="/events" style={{ color:"rgba(26,26,46,0.4)", fontWeight:500 }}>Tədbirlər</Link>
          <Link href="/groups" style={{ color:"rgba(26,26,46,0.4)", fontWeight:500 }}>Qruplar</Link>
          <Link href="/auth" style={{ color:"rgba(26,26,46,0.4)", fontWeight:500 }}>Giriş</Link>
        </div>
        <span>Bakı 🇦🇿 · 2025</span>
      </footer>
    </main>
  );
}
