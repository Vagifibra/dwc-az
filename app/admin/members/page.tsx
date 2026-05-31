"use client";
import { useState } from "react";

const MOCK_MEMBERS = [
  { id:"1", name:"Vagif İbrahimov", email:"vagif@markup.az", role:"super_admin", joined:"28 May 2025", groups:["Marketinq","Startup"], active:true },
  { id:"2", name:"Nigar Əliyeva", email:"nigar@email.com", role:"member", joined:"20 May 2025", groups:["UX/UI","Dizayn"], active:true },
  { id:"3", name:"Tural Məmmədov", email:"tural@email.com", role:"member", joined:"15 May 2025", groups:["SEO","Marketinq"], active:true },
  { id:"4", name:"Aynur Hüseynova", email:"aynur@email.com", role:"editor", joined:"10 May 2025", groups:["AI","Startup"], active:true },
  { id:"5", name:"Rauf Quliyev", email:"rauf@email.com", role:"member", joined:"5 May 2025", groups:["Reklamlar"], active:false },
  { id:"6", name:"Leyla Babayeva", email:"leyla@email.com", role:"member", joined:"1 May 2025", groups:["Qrafik Dizayn","UX/UI"], active:true },
];

type Role = "member" | "editor" | "super_admin";

export default function AdminMembersPage() {
  const [members, setMembers] = useState(MOCK_MEMBERS);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const filtered = members.filter(m => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) || m.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === "all" || m.role === roleFilter;
    return matchSearch && matchRole;
  });

  function changeRole(id: string, role: Role) {
    setMembers(ms => ms.map(m => m.id === id ? { ...m, role } : m));
  }

  function toggleActive(id: string) {
    setMembers(ms => ms.map(m => m.id === id ? { ...m, active: !m.active } : m));
  }

  function deleteMember(id: string) {
    if (!confirm("Bu üzvü silmək istədiyinizdən əminsiniz?")) return;
    setMembers(ms => ms.filter(m => m.id !== id));
  }

  const ROLE_LABELS: Record<Role, { label: string; color: string; bg: string }> = {
    super_admin: { label:"Super Admin", color:"#FF6B35", bg:"rgba(255,107,53,0.1)" },
    editor: { label:"Editor", color:"#667EEA", bg:"rgba(102,126,234,0.1)" },
    member: { label:"Üzv", color:"rgba(26,26,46,0.5)", bg:"rgba(26,26,46,0.06)" },
  };

  return (
    <div style={{ padding:"36px 40px" }}>
      <div style={{ marginBottom:28 }}>
        <h1 style={titleStyle}>Üzvlər</h1>
        <p style={descStyle}>{members.length} qeydiyyatlı üzv</p>
      </div>

      {/* Stats */}
      <div style={{ display:"flex", gap:12, marginBottom:24 }}>
        {[
          { label:"Cəmi üzv", value:members.length, color:"#667EEA" },
          { label:"Aktiv", value:members.filter(m=>m.active).length, color:"#11998E" },
          { label:"Admin", value:members.filter(m=>m.role!=="member").length, color:"#FF6B35" },
        ].map(s => (
          <div key={s.label} style={{ background:"#fff", borderRadius:14, padding:"16px 20px", border:"1px solid rgba(26,26,46,0.07)", borderTop:`3px solid ${s.color}`, flex:1 }}>
            <div style={{ fontFamily:"'Fraunces',serif", fontSize:28, fontWeight:900, letterSpacing:"-0.02em" }}>{s.value}</div>
            <div style={{ fontSize:12, color:"rgba(26,26,46,0.4)", marginTop:2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display:"flex", gap:10, marginBottom:20, flexWrap:"wrap" }}>
        <input
          style={{ ...inputStyle, maxWidth:280 }}
          placeholder="🔍 Ad və ya email ilə axtar..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <div style={{ display:"flex", gap:6 }}>
          {[["all","Hamısı"],["super_admin","Admin"],["editor","Editor"],["member","Üzv"]].map(([v,l]) => (
            <button key={v} style={{ ...filterBtnStyle, ...(roleFilter===v ? activeFilterStyle : {}) }} onClick={()=>setRoleFilter(v)}>{l}</button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={{ background:"#fff", borderRadius:18, border:"1px solid rgba(26,26,46,0.07)", overflow:"hidden", boxShadow:"0 2px 12px rgba(26,26,46,0.04)" }}>
        <div style={tableHeaderStyle}>
          <span style={{ flex:2 }}>Üzv</span>
          <span style={{ flex:1 }}>Rol</span>
          <span style={{ flex:1 }}>Qruplar</span>
          <span style={{ flex:1 }}>Qoşulma tarixi</span>
          <span style={{ flex:1 }}>Status</span>
          <span style={{ width:120 }}>Əməliyyat</span>
        </div>
        {filtered.map((m, i) => {
          const roleInfo = ROLE_LABELS[m.role as Role];
          return (
            <div key={m.id} style={{ ...tableRowStyle, background: i%2===0 ? "#fff" : "#FAFAF9" }}>
              <div style={{ flex:2, display:"flex", alignItems:"center", gap:10 }}>
                <div style={{ width:34, height:34, borderRadius:"50%", background:"#FF6B35", color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:800, flexShrink:0 }}>
                  {m.name[0]}
                </div>
                <div>
                  <div style={{ fontSize:13, fontWeight:700 }}>{m.name}</div>
                  <div style={{ fontSize:11, color:"rgba(26,26,46,0.4)" }}>{m.email}</div>
                </div>
              </div>
              <div style={{ flex:1 }}>
                <select
                  style={{ fontSize:11, fontWeight:700, padding:"3px 8px", borderRadius:6, background:roleInfo.bg, color:roleInfo.color, border:"none", cursor:"pointer" }}
                  value={m.role}
                  onChange={e => changeRole(m.id, e.target.value as Role)}
                >
                  <option value="member">Üzv</option>
                  <option value="editor">Editor</option>
                  <option value="super_admin">Super Admin</option>
                </select>
              </div>
              <div style={{ flex:1, display:"flex", flexWrap:"wrap", gap:4 }}>
                {m.groups.map(g => (
                  <span key={g} style={{ fontSize:10, fontWeight:600, padding:"2px 6px", borderRadius:5, background:"rgba(26,26,46,0.05)", color:"rgba(26,26,46,0.5)" }}>{g}</span>
                ))}
              </div>
              <div style={{ flex:1, fontSize:12, color:"rgba(26,26,46,0.4)" }}>{m.joined}</div>
              <div style={{ flex:1 }}>
                <button
                  onClick={() => toggleActive(m.id)}
                  style={{ fontSize:11, fontWeight:700, padding:"3px 10px", borderRadius:6, border:"none", cursor:"pointer",
                    background: m.active ? "rgba(17,153,142,0.1)" : "rgba(252,70,107,0.08)",
                    color: m.active ? "#11998E" : "#FC466B"
                  }}
                >
                  {m.active ? "✓ Aktiv" : "✗ Passiv"}
                </button>
              </div>
              <div style={{ width:120, display:"flex", gap:6 }}>
                <button style={deleteBtnStyle} onClick={() => deleteMember(m.id)}>🗑 Sil</button>
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div style={{ textAlign:"center", padding:"40px 0", fontSize:13, color:"rgba(26,26,46,0.35)" }}>Nəticə tapılmadı</div>
        )}
      </div>
    </div>
  );
}

const titleStyle: React.CSSProperties = { fontFamily:"'Fraunces',serif", fontSize:28, fontWeight:900, letterSpacing:"-0.02em" };
const descStyle: React.CSSProperties = { fontSize:13, color:"rgba(26,26,46,0.4)", marginTop:4 };
const inputStyle: React.CSSProperties = { padding:"9px 14px", borderRadius:10, border:"1.5px solid rgba(26,26,46,0.1)", background:"#fff", fontSize:13, outline:"none" };
const filterBtnStyle: React.CSSProperties = { padding:"8px 14px", borderRadius:9, border:"1.5px solid rgba(26,26,46,0.1)", background:"#fff", fontSize:12, fontWeight:600, color:"rgba(26,26,46,0.5)", cursor:"pointer" };
const activeFilterStyle: React.CSSProperties = { background:"#1A1A2E", color:"#fff", borderColor:"#1A1A2E" };
const tableHeaderStyle: React.CSSProperties = { display:"flex", alignItems:"center", gap:12, padding:"12px 20px", background:"rgba(26,26,46,0.03)", borderBottom:"1px solid rgba(26,26,46,0.07)", fontSize:11, fontWeight:700, color:"rgba(26,26,46,0.4)", textTransform:"uppercase", letterSpacing:"0.06em" };
const tableRowStyle: React.CSSProperties = { display:"flex", alignItems:"center", gap:12, padding:"14px 20px", borderBottom:"1px solid rgba(26,26,46,0.05)" };
const deleteBtnStyle: React.CSSProperties = { padding:"6px 10px", background:"rgba(252,70,107,0.08)", color:"#FC466B", border:"1px solid rgba(252,70,107,0.15)", borderRadius:7, fontSize:11, cursor:"pointer" };
