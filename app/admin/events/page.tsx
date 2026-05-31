"use client";
import { useState } from "react";

const MOCK_EVENTS = [
  { id:"1", title:"Marketinq Meetup #12", date:"15 İyun 2025", time:"19:00", location:"Impact Hub Bakı", type:"Meetup", capacity:40, filled:28, color:"#FF6B35", gradient:"linear-gradient(135deg,#FF6B35,#F7931E)" },
  { id:"2", title:"UX/UI Design Workshop", date:"22 İyun 2025", time:"14:00", location:"Texnopark Bakı", type:"Workshop", capacity:25, filled:20, color:"#30CFD0", gradient:"linear-gradient(135deg,#30CFD0,#667EEA)" },
  { id:"3", title:"Startup Pitch Night", date:"29 İyun 2025", time:"18:30", location:"SABAH Hub", type:"Pitch", capacity:60, filled:35, color:"#667EEA", gradient:"linear-gradient(135deg,#667EEA,#764BA2)" },
  { id:"4", title:"AI Tools Masterclass", date:"6 İyul 2025", time:"19:00", location:"Online / Zoom", type:"Online", capacity:100, filled:67, color:"#4FACFE", gradient:"linear-gradient(135deg,#4FACFE,#00F2FE)" },
  { id:"5", title:"SEO Konfransı 2025", date:"20 İyul 2025", time:"10:00", location:"Hilton Baku", type:"Konfrans", capacity:150, filled:89, color:"#F7971E", gradient:"linear-gradient(135deg,#F7971E,#FFD200)" },
  { id:"6", title:"DWC Community Günü", date:"3 Avqust 2025", time:"15:00", location:"Bakı", type:"Networking", capacity:200, filled:44, color:"#FC466B", gradient:"linear-gradient(135deg,#FC466B,#3F5EFB)" },
];

const TYPES = ["Meetup","Workshop","Pitch","Online","Konfrans","Networking"];
const EMPTY_FORM = { title:"", date:"", time:"", location:"", type:"Meetup", capacity:"50", description:"", color:"#FF6B35", gradient:"linear-gradient(135deg,#FF6B35,#F7931E)" };

export default function AdminEventsPage() {
  const [events, setEvents] = useState(MOCK_EVENTS);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string|null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [showRegs, setShowRegs] = useState<string|null>(null);

  function set(k: string, v: string) { setForm(f => ({ ...f, [k]: v })); }

  function handleEdit(ev: typeof MOCK_EVENTS[0]) {
    setForm({ title:ev.title, date:ev.date, time:ev.time, location:ev.location, type:ev.type, capacity:String(ev.capacity), description:"", color:ev.color, gradient:ev.gradient });
    setEditId(ev.id);
    setShowForm(true);
  }

  function handleSave() {
    if (editId) {
      setEvents(evs => evs.map(e => e.id === editId ? { ...e, ...form, capacity: Number(form.capacity) } : e));
    } else {
      setEvents(evs => [...evs, { ...form, id: Date.now().toString(), filled: 0, capacity: Number(form.capacity) }]);
    }
    setShowForm(false);
    setEditId(null);
    setForm(EMPTY_FORM);
  }

  function handleDelete(id: string) {
    if (!confirm("Bu tədbiri silmək istədiyinizdən əminsiniz?")) return;
    setEvents(evs => evs.filter(e => e.id !== id));
  }

  const MOCK_REGS = [
    { name:"Əli Həsənov", email:"ali@email.com", date:"12 May" },
    { name:"Nigar Əliyeva", email:"nigar@email.com", date:"13 May" },
    { name:"Tural Məmmədov", email:"tural@email.com", date:"14 May" },
  ];

  return (
    <div style={{ padding:"36px 40px" }}>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:28 }}>
        <div>
          <h1 style={titleStyle}>Tədbirlər</h1>
          <p style={descStyle}>{events.length} aktiv tədbir</p>
        </div>
        <button style={addBtnStyle} onClick={() => { setShowForm(true); setEditId(null); setForm(EMPTY_FORM); }}>
          + Yeni Tədbir
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div style={formCardStyle}>
          <div style={{ fontSize:16, fontWeight:800, marginBottom:20 }}>{editId ? "Tədbiri Redaktə Et" : "Yeni Tədbir"}</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
            <Field label="Başlıq *"><input style={inputStyle} value={form.title} onChange={e=>set("title",e.target.value)} placeholder="Tədbirin adı" /></Field>
            <Field label="Növ">
              <select style={inputStyle} value={form.type} onChange={e=>set("type",e.target.value)}>
                {TYPES.map(t=><option key={t}>{t}</option>)}
              </select>
            </Field>
            <Field label="Tarix *"><input style={inputStyle} type="text" value={form.date} onChange={e=>set("date",e.target.value)} placeholder="15 İyun 2025" /></Field>
            <Field label="Saat *"><input style={inputStyle} type="text" value={form.time} onChange={e=>set("time",e.target.value)} placeholder="19:00" /></Field>
            <Field label="Yer *"><input style={inputStyle} value={form.location} onChange={e=>set("location",e.target.value)} placeholder="Impact Hub Bakı" /></Field>
            <Field label="Kapasite"><input style={inputStyle} type="number" value={form.capacity} onChange={e=>set("capacity",e.target.value)} /></Field>
          </div>
          <div style={{ display:"flex", gap:10, marginTop:20 }}>
            <button style={saveBtnStyle} onClick={handleSave}>Saxla</button>
            <button style={cancelBtnStyle} onClick={() => { setShowForm(false); setEditId(null); }}>Ləğv et</button>
          </div>
        </div>
      )}

      {/* Events Grid */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:14 }}>
        {events.map(ev => {
          const pct = Math.round((ev.filled/ev.capacity)*100);
          return (
            <div key={ev.id} style={evCardStyle}>
              <div style={{ height:6, background:ev.gradient, borderRadius:"12px 12px 0 0", margin:"-24px -24px 18px" }} />
              <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:10 }}>
                <div>
                  <div style={{ fontSize:15, fontWeight:800, marginBottom:4 }}>{ev.title}</div>
                  <div style={{ fontSize:12, color:"rgba(26,26,46,0.45)" }}>{ev.date} · {ev.time} · {ev.location}</div>
                </div>
                <span style={{ fontSize:10, fontWeight:700, padding:"3px 8px", borderRadius:6, background:"rgba(26,26,46,0.06)", color:"rgba(26,26,46,0.5)" }}>{ev.type}</span>
              </div>
              <div style={{ marginBottom:14 }}>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:"rgba(26,26,46,0.4)", marginBottom:5 }}>
                  <span>{ev.filled}/{ev.capacity} qeydiyyat</span><span>{pct}%</span>
                </div>
                <div style={{ height:6, background:"rgba(26,26,46,0.07)", borderRadius:100 }}>
                  <div style={{ height:"100%", width:`${pct}%`, background:ev.color, borderRadius:100 }} />
                </div>
              </div>
              <div style={{ display:"flex", gap:8 }}>
                <button style={editBtnStyle} onClick={()=>handleEdit(ev)}>✏️ Redaktə</button>
                <button style={regsBtnStyle} onClick={()=>setShowRegs(showRegs===ev.id?null:ev.id)}>👥 Qeydiyyatlar ({ev.filled})</button>
                <button style={deleteBtnStyle} onClick={()=>handleDelete(ev.id)}>🗑</button>
              </div>
              {showRegs === ev.id && (
                <div style={{ marginTop:14, borderTop:"1px solid rgba(26,26,46,0.07)", paddingTop:14 }}>
                  <div style={{ fontSize:12, fontWeight:700, marginBottom:10, color:"rgba(26,26,46,0.5)", textTransform:"uppercase", letterSpacing:"0.06em" }}>Qeydiyyat siyahısı</div>
                  {MOCK_REGS.map((r,i)=>(
                    <div key={i} style={{ display:"flex", justifyContent:"space-between", padding:"8px 10px", background:"#FAFAF9", borderRadius:8, marginBottom:6, fontSize:13 }}>
                      <div><span style={{ fontWeight:600 }}>{r.name}</span> · <span style={{ color:"rgba(26,26,46,0.45)" }}>{r.email}</span></div>
                      <span style={{ color:"rgba(26,26,46,0.35)", fontSize:11 }}>{r.date}</span>
                    </div>
                  ))}
                  <button style={{ ...editBtnStyle, marginTop:8, width:"100%", justifyContent:"center" }}>📥 Excel Export</button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Field({ label, children }: { label:string; children:React.ReactNode }) {
  return <div style={{ display:"flex", flexDirection:"column", gap:5 }}><label style={{ fontSize:12, fontWeight:600, color:"rgba(26,26,46,0.6)" }}>{label}</label>{children}</div>;
}

const titleStyle: React.CSSProperties = { fontFamily:"'Fraunces',serif", fontSize:28, fontWeight:900, letterSpacing:"-0.02em" };
const descStyle: React.CSSProperties = { fontSize:13, color:"rgba(26,26,46,0.4)", marginTop:4 };
const addBtnStyle: React.CSSProperties = { padding:"10px 20px", background:"#1A1A2E", color:"#fff", border:"none", borderRadius:12, fontSize:13, fontWeight:700, cursor:"pointer" };
const formCardStyle: React.CSSProperties = { background:"#fff", borderRadius:18, padding:24, border:"1px solid rgba(26,26,46,0.08)", marginBottom:24, boxShadow:"0 2px 12px rgba(26,26,46,0.06)" };
const inputStyle: React.CSSProperties = { padding:"10px 12px", borderRadius:10, border:"1.5px solid rgba(26,26,46,0.1)", background:"#FAFAF9", fontSize:13, width:"100%" };
const saveBtnStyle: React.CSSProperties = { padding:"10px 24px", background:"#1A1A2E", color:"#fff", border:"none", borderRadius:10, fontSize:13, fontWeight:700, cursor:"pointer" };
const cancelBtnStyle: React.CSSProperties = { padding:"10px 20px", background:"transparent", color:"rgba(26,26,46,0.5)", border:"1.5px solid rgba(26,26,46,0.12)", borderRadius:10, fontSize:13, fontWeight:600, cursor:"pointer" };
const evCardStyle: React.CSSProperties = { background:"#fff", borderRadius:16, padding:24, border:"1px solid rgba(26,26,46,0.07)", boxShadow:"0 2px 10px rgba(26,26,46,0.04)" };
const editBtnStyle: React.CSSProperties = { display:"inline-flex", alignItems:"center", gap:5, padding:"7px 12px", background:"rgba(26,26,46,0.05)", color:"rgba(26,26,46,0.6)", border:"1px solid rgba(26,26,46,0.1)", borderRadius:8, fontSize:12, fontWeight:600, cursor:"pointer" };
const regsBtnStyle: React.CSSProperties = { display:"inline-flex", alignItems:"center", gap:5, padding:"7px 12px", background:"rgba(102,126,234,0.08)", color:"#667EEA", border:"1px solid rgba(102,126,234,0.15)", borderRadius:8, fontSize:12, fontWeight:600, cursor:"pointer" };
const deleteBtnStyle: React.CSSProperties = { padding:"7px 10px", background:"rgba(252,70,107,0.08)", color:"#FC466B", border:"1px solid rgba(252,70,107,0.15)", borderRadius:8, fontSize:12, cursor:"pointer" };
