"use client";
import { useState } from "react";

const MOCK_SUBS = [
  { id:"1", name:"Nigar Əliyeva", email:"nigar@email.com", active:true, joined:"20 May 2025" },
  { id:"2", name:"Tural Məmmədov", email:"tural@email.com", active:true, joined:"18 May 2025" },
  { id:"3", name:"Aynur Hüseynova", email:"aynur@email.com", active:true, joined:"15 May 2025" },
  { id:"4", name:"Rauf Quliyev", email:"rauf@email.com", active:false, joined:"10 May 2025" },
  { id:"5", name:"Leyla Babayeva", email:"leyla@email.com", active:true, joined:"8 May 2025" },
  { id:"6", name:"Kamran Rəsulов", email:"kamran@email.com", active:true, joined:"5 May 2025" },
];

const MOCK_HISTORY = [
  { id:"1", subject:"DWC Həftəlik Xülasə #4", sent:"20 May 2025", recipients:87, opens:64 },
  { id:"2", subject:"Yeni Tədbirlər — İyun 2025", sent:"13 May 2025", recipients:82, opens:71 },
  { id:"3", subject:"DWC Həftəlik Xülasə #3", sent:"6 May 2025", recipients:75, opens:58 },
];

export default function AdminNewsletterPage() {
  const [subs, setSubs] = useState(MOCK_SUBS);
  const [tab, setTab] = useState<"compose"|"subscribers"|"history">("compose");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [sent, setSent] = useState(false);
  const [search, setSearch] = useState("");

  const activeSubs = subs.filter(s => s.active);
  const filtered = subs.filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.email.toLowerCase().includes(search.toLowerCase()));

  function toggleSub(id: string) {
    setSubs(ss => ss.map(s => s.id === id ? { ...s, active: !s.active } : s));
  }
  function deleteSub(id: string) {
    setSubs(ss => ss.filter(s => s.id !== id));
  }

  function handleSend() {
    if (!subject || !body) return;
    setSent(true);
    setTimeout(() => { setSent(false); setSubject(""); setBody(""); setTab("history"); }, 1500);
  }

  return (
    <div style={{ padding:"36px 40px" }}>
      <div style={{ marginBottom:24 }}>
        <h1 style={titleStyle}>Newsletter</h1>
        <p style={descStyle}>Email kampaniyalarını idarə edin</p>
      </div>

      {/* Stats */}
      <div style={{ display:"flex", gap:12, marginBottom:24 }}>
        {[
          { label:"Aktiv abunəçi", value:activeSubs.length, color:"#11998E" },
          { label:"Cəmi abunəçi", value:subs.length, color:"#667EEA" },
          { label:"Göndərilən", value:MOCK_HISTORY.length, color:"#FF6B35" },
          { label:"Orta açılma", value:"74%", color:"#F7971E" },
        ].map(s => (
          <div key={s.label} style={{ background:"#fff", borderRadius:14, padding:"16px 20px", border:"1px solid rgba(26,26,46,0.07)", borderTop:`3px solid ${s.color}`, flex:1 }}>
            <div style={{ fontFamily:"'Fraunces',serif", fontSize:28, fontWeight:900 }}>{s.value}</div>
            <div style={{ fontSize:12, color:"rgba(26,26,46,0.4)", marginTop:2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display:"flex", gap:6, background:"rgba(26,26,46,0.06)", padding:4, borderRadius:12, marginBottom:24, width:"fit-content" }}>
        {[["compose","✉️ Yeni Email"],["subscribers","👥 Abunəçilər"],["history","📋 Tarixçə"]].map(([v,l]) => (
          <button key={v} style={{ ...tabBtnStyle, ...(tab===v ? activeTabStyle : {}) }} onClick={()=>setTab(v as any)}>{l}</button>
        ))}
      </div>

      {/* Compose */}
      {tab === "compose" && (
        <div style={composeCardStyle}>
          {sent ? (
            <div style={{ textAlign:"center", padding:"40px 0" }}>
              <div style={{ fontSize:48, marginBottom:12 }}>🎉</div>
              <div style={{ fontFamily:"'Fraunces',serif", fontSize:22, fontWeight:900 }}>Göndərildi!</div>
              <div style={{ fontSize:14, color:"rgba(26,26,46,0.45)", marginTop:6 }}>{activeSubs.length} abunəçiyə uğurla göndərildi.</div>
            </div>
          ) : (
            <>
              <div style={{ fontSize:15, fontWeight:800, marginBottom:20 }}>Yeni Email Göndər</div>
              <div style={{ marginBottom:14 }}>
                <div style={{ fontSize:12, fontWeight:600, color:"rgba(26,26,46,0.55)", marginBottom:5 }}>Mövzu *</div>
                <input style={inputStyle} placeholder="DWC Həftəlik Xülasə #5" value={subject} onChange={e=>setSubject(e.target.value)} />
              </div>
              <div style={{ marginBottom:16 }}>
                <div style={{ fontSize:12, fontWeight:600, color:"rgba(26,26,46,0.55)", marginBottom:5 }}>Məzmun *</div>
                <textarea style={{ ...inputStyle, minHeight:200, resize:"vertical" }} placeholder="Email məzmununu yazın..." value={body} onChange={e=>setBody(e.target.value)} />
              </div>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"12px 16px", background:"rgba(17,153,142,0.06)", border:"1px solid rgba(17,153,142,0.15)", borderRadius:10, marginBottom:16 }}>
                <span style={{ fontSize:13, color:"rgba(26,26,46,0.6)" }}>Alıcılar: <strong>{activeSubs.length} aktiv abunəçi</strong></span>
              </div>
              <button style={{ ...sendBtnStyle, opacity: (!subject||!body)?0.5:1 }} onClick={handleSend} disabled={!subject||!body}>
                📤 {activeSubs.length} Abunəçiyə Göndər
              </button>
            </>
          )}
        </div>
      )}

      {/* Subscribers */}
      {tab === "subscribers" && (
        <div>
          <input style={{ ...inputStyle, maxWidth:300, marginBottom:16 }} placeholder="🔍 Axtar..." value={search} onChange={e=>setSearch(e.target.value)} />
          <div style={{ background:"#fff", borderRadius:18, border:"1px solid rgba(26,26,46,0.07)", overflow:"hidden" }}>
            {filtered.map((s,i) => (
              <div key={s.id} style={{ display:"flex", alignItems:"center", gap:12, padding:"14px 20px", borderBottom:"1px solid rgba(26,26,46,0.05)", background:i%2===0?"#fff":"#FAFAF9" }}>
                <div style={{ width:32, height:32, borderRadius:"50%", background:"#667EEA", color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:800, flexShrink:0 }}>{s.name[0]}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13, fontWeight:700 }}>{s.name}</div>
                  <div style={{ fontSize:11, color:"rgba(26,26,46,0.4)" }}>{s.email} · {s.joined}</div>
                </div>
                <button onClick={()=>toggleSub(s.id)} style={{ fontSize:11, fontWeight:700, padding:"3px 10px", borderRadius:6, border:"none", cursor:"pointer", background:s.active?"rgba(17,153,142,0.1)":"rgba(252,70,107,0.08)", color:s.active?"#11998E":"#FC466B" }}>
                  {s.active?"✓ Aktiv":"✗ Passiv"}
                </button>
                <button onClick={()=>deleteSub(s.id)} style={{ padding:"6px 10px", background:"rgba(252,70,107,0.08)", color:"#FC466B", border:"1px solid rgba(252,70,107,0.15)", borderRadius:7, fontSize:11, cursor:"pointer" }}>🗑</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* History */}
      {tab === "history" && (
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {MOCK_HISTORY.map(h => (
            <div key={h.id} style={{ background:"#fff", borderRadius:16, padding:"20px 24px", border:"1px solid rgba(26,26,46,0.07)", display:"flex", alignItems:"center", gap:16 }}>
              <div style={{ width:44, height:44, borderRadius:12, background:"rgba(255,107,53,0.1)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>📧</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:14, fontWeight:800, marginBottom:3 }}>{h.subject}</div>
                <div style={{ fontSize:12, color:"rgba(26,26,46,0.4)" }}>Göndərildi: {h.sent}</div>
              </div>
              <div style={{ display:"flex", gap:16 }}>
                <div style={{ textAlign:"center" }}>
                  <div style={{ fontSize:18, fontWeight:900, fontFamily:"'Fraunces',serif" }}>{h.recipients}</div>
                  <div style={{ fontSize:11, color:"rgba(26,26,46,0.4)" }}>Alıcı</div>
                </div>
                <div style={{ textAlign:"center" }}>
                  <div style={{ fontSize:18, fontWeight:900, fontFamily:"'Fraunces',serif", color:"#11998E" }}>{h.opens}</div>
                  <div style={{ fontSize:11, color:"rgba(26,26,46,0.4)" }}>Açan</div>
                </div>
                <div style={{ textAlign:"center" }}>
                  <div style={{ fontSize:18, fontWeight:900, fontFamily:"'Fraunces',serif", color:"#667EEA" }}>{Math.round(h.opens/h.recipients*100)}%</div>
                  <div style={{ fontSize:11, color:"rgba(26,26,46,0.4)" }}>Açılma</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const titleStyle: React.CSSProperties = { fontFamily:"'Fraunces',serif", fontSize:28, fontWeight:900, letterSpacing:"-0.02em" };
const descStyle: React.CSSProperties = { fontSize:13, color:"rgba(26,26,46,0.4)", marginTop:4 };
const tabBtnStyle: React.CSSProperties = { padding:"7px 16px", borderRadius:9, border:"none", fontSize:13, fontWeight:600, color:"rgba(26,26,46,0.5)", background:"transparent", cursor:"pointer" };
const activeTabStyle: React.CSSProperties = { background:"#fff", color:"#1A1A2E", boxShadow:"0 2px 8px rgba(26,26,46,0.1)" };
const composeCardStyle: React.CSSProperties = { background:"#fff", borderRadius:18, padding:28, border:"1px solid rgba(26,26,46,0.07)", maxWidth:640 };
const inputStyle: React.CSSProperties = { padding:"11px 14px", borderRadius:11, border:"1.5px solid rgba(26,26,46,0.1)", background:"#FAFAF9", fontSize:14, outline:"none", width:"100%" };
const sendBtnStyle: React.CSSProperties = { width:"100%", padding:"13px", background:"#1A1A2E", color:"#fff", border:"none", borderRadius:12, fontSize:14, fontWeight:700, cursor:"pointer" };
