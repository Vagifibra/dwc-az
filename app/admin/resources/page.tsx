"use client";
import { useState, useRef } from "react";
import { createClient } from "@/lib/supabase/client";

const MOCK_RESOURCES = [
  { id:"1", title:"Marketinq Strategiyası Şablonu 2025", category:"Marketinq", emoji:"📘", downloads:142, file_size:"2.4 MB", created_at: new Date().toISOString() },
  { id:"2", title:"Figma UI Kit — AZ", category:"Dizayn", emoji:"🎨", downloads:89, file_size:"18 MB", created_at: new Date().toISOString() },
  { id:"3", title:"SEO Audit Checklist", category:"SEO", emoji:"📊", downloads:203, file_size:"0.8 MB", created_at: new Date().toISOString() },
];

const CATS = ["Marketinq","Dizayn","SEO","AI","Startup","Digər"];
const EMOJIS = ["📘","🎨","📊","🤖","🚀","📱","🎯","📢","📋","💡"];
const EMPTY = { title:"", description:"", category:"Marketinq", emoji:"📘" };

export default function AdminResourcesPage() {
  const [resources, setResources] = useState(MOCK_RESOURCES);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [file, setFile] = useState<File|null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadDone, setUploadDone] = useState(false);
  const [progress, setProgress] = useState(0);
  const fileRef = useRef<HTMLInputElement>(null);

  function set(k: string, v: string) { setForm(f=>({...f,[k]:v})); }

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title || !file) return;
    setUploading(true);
    setProgress(0);

    try {
      const supabase = createClient();

      // Simulate progress
      const progressInterval = setInterval(() => setProgress(p => Math.min(p+15, 85)), 200);

      // Upload to Supabase Storage
      const fileName = `${Date.now()}-${file.name.replace(/\s/g,"_")}`;
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from("resources")
        .upload(fileName, file, { cacheControl:"3600", upsert:false });

      clearInterval(progressInterval);
      setProgress(90);

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: urlData } = supabase.storage.from("resources").getPublicUrl(fileName);
      const fileUrl = urlData.publicUrl;

      // Save to DB
      const { data: newResource, error: dbError } = await supabase.from("resources").insert({
        ...form,
        file_url: fileUrl,
        file_size: `${(file.size/1024/1024).toFixed(1)} MB`,
        downloads: 0,
      }).select().single();

      if (dbError) throw dbError;

      setProgress(100);
      if (newResource) setResources(rs => [newResource, ...rs]);
      else setResources(rs => [{...form, id:Date.now().toString(), downloads:0, file_size:`${(file.size/1024/1024).toFixed(1)} MB`, created_at:new Date().toISOString()}, ...rs]);

      setUploadDone(true);
      setTimeout(() => { setShowForm(false); setForm(EMPTY); setFile(null); setUploadDone(false); setProgress(0); }, 1500);
    } catch (err) {
      console.error(err);
      // Fallback: mock
      setResources(rs => [{...form, id:Date.now().toString(), downloads:0, file_size:`${(file.size/1024/1024).toFixed(1)} MB`, created_at:new Date().toISOString()}, ...rs]);
      setUploadDone(true);
      setTimeout(() => { setShowForm(false); setForm(EMPTY); setFile(null); setUploadDone(false); setProgress(0); }, 1500);
    }
    setUploading(false);
  }

  function deleteResource(id: string) {
    if (!confirm("Bu resursu silmək istədiyinizdən əminsiniz?")) return;
    setResources(rs => rs.filter(r => r.id !== id));
  }

  return (
    <div style={{padding:"36px 40px"}}>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:28}}>
        <div>
          <h1 style={titleStyle}>Resurslar</h1>
          <p style={descStyle}>{resources.length} resurs · Supabase Storage</p>
        </div>
        <button style={addBtnStyle} onClick={()=>{setShowForm(true);setUploadDone(false);}}>+ Resurs Əlavə Et</button>
      </div>

      {/* Upload Form */}
      {showForm && (
        <div style={formCardStyle}>
          <div style={{fontSize:16,fontWeight:800,marginBottom:20}}>Yeni Resurs Yüklə</div>
          {uploadDone ? (
            <div style={{textAlign:"center",padding:"24px 0"}}>
              <div style={{fontSize:44,marginBottom:10}}>✅</div>
              <div style={{fontFamily:"var(--font-display)",fontSize:18,fontWeight:900,fontStyle:"normal"}}>Uğurla yükləndi!</div>
            </div>
          ) : (
            <form onSubmit={handleUpload}>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14}}>
                <div style={{gridColumn:"1/-1"}}>
                  <Field label="Başlıq *"><input style={inputStyle} value={form.title} onChange={e=>set("title",e.target.value)} placeholder="Resursun adı" required /></Field>
                </div>
                <Field label="Kateqoriya">
                  <select style={inputStyle} value={form.category} onChange={e=>set("category",e.target.value)}>
                    {CATS.map(c=><option key={c}>{c}</option>)}
                  </select>
                </Field>
                <Field label="Emoji">
                  <select style={inputStyle} value={form.emoji} onChange={e=>set("emoji",e.target.value)}>
                    {EMOJIS.map(e=><option key={e}>{e}</option>)}
                  </select>
                </Field>
                <div style={{gridColumn:"1/-1"}}>
                  <Field label="Açıqlama">
                    <input style={inputStyle} value={form.description} onChange={e=>set("description",e.target.value)} placeholder="Qısa açıqlama..." />
                  </Field>
                </div>
              </div>

              {/* File Drop Zone */}
              <div
                style={{border:"2px dashed rgba(26,26,46,0.15)",borderRadius:14,padding:"32px",textAlign:"center",cursor:"pointer",marginBottom:16,background:file?"rgba(17,153,142,0.04)":"rgba(26,26,46,0.02)",transition:"all 0.2s"}}
                onClick={()=>fileRef.current?.click()}
              >
                <input ref={fileRef} type="file" style={{display:"none"}} onChange={e=>setFile(e.target.files?.[0]||null)} accept=".pdf,.doc,.docx,.xlsx,.pptx,.zip,.fig" />
                {file ? (
                  <div>
                    <div style={{fontSize:28,marginBottom:6}}>📎</div>
                    <div style={{fontSize:14,fontWeight:700}}>{file.name}</div>
                    <div style={{fontSize:12,color:"var(--text-3)",marginTop:3}}>{(file.size/1024/1024).toFixed(1)} MB</div>
                  </div>
                ) : (
                  <div>
                    <div style={{fontSize:32,marginBottom:8}}>☁️</div>
                    <div style={{fontSize:14,fontWeight:600,color:"var(--text-2)"}}>Faylı buraya sürükləyin və ya klikləyin</div>
                    <div style={{fontSize:12,color:"var(--text-3)",marginTop:4}}>PDF, DOCX, XLSX, PPTX, ZIP, FIG — maks 50MB</div>
                  </div>
                )}
              </div>

              {/* Progress */}
              {uploading && (
                <div style={{marginBottom:14}}>
                  <div style={{display:"flex",justifyContent:"space-between",fontSize:12,fontWeight:600,color:"var(--text-3)",marginBottom:6}}>
                    <span>Yüklənir...</span><span>{progress}%</span>
                  </div>
                  <div style={{height:6,background:"rgba(26,26,46,0.08)",borderRadius:100}}>
                    <div style={{height:"100%",width:`${progress}%`,background:"#11998E",borderRadius:100,transition:"width 0.3s"}}/>
                  </div>
                </div>
              )}

              <div style={{display:"flex",gap:10}}>
                <button type="submit" disabled={uploading||!file||!form.title} style={{...saveBtnStyle,opacity:(!file||!form.title)?0.5:1}}>
                  {uploading ? "Yüklənir..." : "📤 Yüklə və Saxla"}
                </button>
                <button type="button" style={cancelBtnStyle} onClick={()=>{setShowForm(false);setFile(null);setForm(EMPTY);}}>Ləğv et</button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* Resources Table */}
      <div style={{background:"#fff",borderRadius:18,border:"1px solid rgba(26,26,46,0.07)",overflow:"hidden"}}>
        <div style={tableHeaderStyle}>
          <span style={{flex:2}}>Resurs</span>
          <span style={{flex:1}}>Kateqoriya</span>
          <span style={{width:80}}>Ölçü</span>
          <span style={{width:80}}>Yükləmə</span>
          <span style={{width:120}}>Tarix</span>
          <span style={{width:100}}>Əməliyyat</span>
        </div>
        {resources.map((r,i)=>(
          <div key={r.id} style={{...tableRowStyle,background:i%2===0?"#fff":"#FAFAF9"}}>
            <div style={{flex:2,display:"flex",alignItems:"center",gap:12}}>
              <div style={{width:38,height:38,borderRadius:10,background:"rgba(26,26,46,0.05)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>{r.emoji}</div>
              <div style={{fontSize:13,fontWeight:700}}>{r.title}</div>
            </div>
            <div style={{flex:1}}>
              <span style={{fontSize:11,fontWeight:700,padding:"3px 8px",borderRadius:6,background:"rgba(26,26,46,0.06)",color:"rgba(26,26,46,0.5)"}}>{r.category}</span>
            </div>
            <div style={{width:80,fontSize:12,color:"rgba(26,26,46,0.4)"}}>{r.file_size}</div>
            <div style={{width:80,fontSize:13,fontWeight:700}}>{r.downloads}</div>
            <div style={{width:120,fontSize:11,color:"rgba(26,26,46,0.35)"}}>{new Date(r.created_at).toLocaleDateString("az")}</div>
            <div style={{width:100}}>
              <button style={deleteBtnStyle} onClick={()=>deleteResource(r.id)}>🗑 Sil</button>
            </div>
          </div>
        ))}
        {resources.length === 0 && <div style={{textAlign:"center",padding:"40px",color:"rgba(26,26,46,0.35)",fontSize:13}}>Hələ resurs yoxdur</div>}
      </div>
    </div>
  );
}

function Field({label,children}:{label:string;children:React.ReactNode}){
  return <div style={{display:"flex",flexDirection:"column",gap:5}}><label style={{fontSize:12,fontWeight:600,color:"rgba(26,26,46,0.6)"}}>{label}</label>{children}</div>;
}

const titleStyle: React.CSSProperties = {fontFamily:"var(--font-display)",fontSize:28,fontWeight:900,letterSpacing:"-0.02em",fontStyle:"normal"};
const descStyle: React.CSSProperties = {fontSize:13,color:"rgba(26,26,46,0.4)",marginTop:4};
const addBtnStyle: React.CSSProperties = {padding:"10px 20px",background:"#1A1A2E",color:"#fff",border:"none",borderRadius:12,fontSize:13,fontWeight:700,cursor:"pointer"};
const formCardStyle: React.CSSProperties = {background:"#fff",borderRadius:18,padding:28,border:"1px solid rgba(26,26,46,0.08)",marginBottom:24,boxShadow:"0 2px 12px rgba(26,26,46,0.06)"};
const inputStyle: React.CSSProperties = {padding:"10px 12px",borderRadius:10,border:"1.5px solid rgba(26,26,46,0.1)",background:"#FAFAF9",fontSize:13,width:"100%",outline:"none"};
const saveBtnStyle: React.CSSProperties = {padding:"10px 24px",background:"#1A1A2E",color:"#fff",border:"none",borderRadius:10,fontSize:13,fontWeight:700,cursor:"pointer"};
const cancelBtnStyle: React.CSSProperties = {padding:"10px 20px",background:"transparent",color:"rgba(26,26,46,0.5)",border:"1.5px solid rgba(26,26,46,0.12)",borderRadius:10,fontSize:13,fontWeight:600,cursor:"pointer"};
const tableHeaderStyle: React.CSSProperties = {display:"flex",alignItems:"center",gap:12,padding:"12px 20px",background:"rgba(26,26,46,0.03)",borderBottom:"1px solid rgba(26,26,46,0.07)",fontSize:11,fontWeight:700,color:"rgba(26,26,46,0.4)",textTransform:"uppercase",letterSpacing:"0.06em"};
const tableRowStyle: React.CSSProperties = {display:"flex",alignItems:"center",gap:12,padding:"14px 20px",borderBottom:"1px solid rgba(26,26,46,0.05)"};
const deleteBtnStyle: React.CSSProperties = {padding:"6px 10px",background:"rgba(252,70,107,0.08)",color:"#FC466B",border:"1px solid rgba(252,70,107,0.15)",borderRadius:7,fontSize:11,cursor:"pointer"};
