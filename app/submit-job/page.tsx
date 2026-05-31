"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

const CATEGORIES = ["Marketinq", "Dizayn", "SEO", "Startup", "AI", "Proqramlaşdırma", "Digər"];
const MODES = ["Remote", "Ofis", "Hibrid"];
const TYPES = ["Tam ştat", "Yarım ştat", "Freelance", "Equity"];

export default function SubmitJobPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    title: "", company: "", salary: "", category: "Marketinq",
    mode: "Remote" as const, type: "Tam ştat" as const,
    description: "", tags: "", contact_email: "",
  });

  const supabase = createClient();

  function set(key: string, val: string) {
    setForm(f => ({ ...f, [key]: val }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();

    const { error } = await supabase.from("jobs").insert({
      ...form,
      tags: form.tags.split(",").map(t => t.trim()).filter(Boolean),
      status: "pending",
      submitted_by: user?.id,
    });

    setLoading(false);
    if (!error) setDone(true);
  }

  if (done) return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <div style={{ fontSize: 56, textAlign: "center" }}>🎉</div>
        <h2 style={titleStyle}>Elan göndərildi!</h2>
        <p style={descStyle}>Elanınız admin tərəfindən nəzərdən keçiriləcək. Təsdiqləndikdən sonra yayımlanacaq.</p>
        <button style={btnStyle} onClick={() => router.push("/jobs")}>İş Elanlarına Qayıt</button>
      </div>
    </div>
  );

  return (
    <div style={pageStyle}>
      <div style={{ ...cardStyle, maxWidth: 600 }}>
        <h1 style={titleStyle}>İş Elanı Yerləşdir</h1>
        <p style={descStyle}>Elanınız admin tərəfindən təsdiqləndikdən sonra yayımlanacaq. Tamamilə pulsuzdur.</p>

        <form onSubmit={handleSubmit} style={formStyle}>
          <Field label="Vəzifə adı *">
            <input style={inputStyle} required placeholder="məs: Senior SMM Mütəxəssisi" value={form.title} onChange={e => set("title", e.target.value)} />
          </Field>
          <Field label="Şirkət adı *">
            <input style={inputStyle} required placeholder="Şirkətin adı" value={form.company} onChange={e => set("company", e.target.value)} />
          </Field>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <Field label="Kateqoriya">
              <select style={inputStyle} value={form.category} onChange={e => set("category", e.target.value)}>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="Maaş">
              <input style={inputStyle} placeholder="məs: 1000–1500 ₼" value={form.salary} onChange={e => set("salary", e.target.value)} />
            </Field>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <Field label="Format">
              <select style={inputStyle} value={form.mode} onChange={e => set("mode", e.target.value)}>
                {MODES.map(m => <option key={m}>{m}</option>)}
              </select>
            </Field>
            <Field label="İş növü">
              <select style={inputStyle} value={form.type} onChange={e => set("type", e.target.value)}>
                {TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </Field>
          </div>
          <Field label="Ətraflı məlumat *">
            <textarea style={{ ...inputStyle, minHeight: 120, resize: "vertical" }} required placeholder="Vəzifənin məsuliyyətləri, tələblər..." value={form.description} onChange={e => set("description", e.target.value)} />
          </Field>
          <Field label="Teqlər (vergüllə ayırın)">
            <input style={inputStyle} placeholder="məs: Figma, Brend, Social Media" value={form.tags} onChange={e => set("tags", e.target.value)} />
          </Field>
          <Field label="Əlaqə emaili *">
            <input style={inputStyle} type="email" required placeholder="hr@sirket.az" value={form.contact_email} onChange={e => set("contact_email", e.target.value)} />
          </Field>

          <div style={{ background: "rgba(247,151,30,0.08)", border: "1px solid rgba(247,151,30,0.2)", borderRadius: 12, padding: "12px 16px", fontSize: 13, color: "#F7971E" }}>
            ⏳ Elanlar admin tərəfindən yoxlanıldıqdan sonra yayımlanır (adətən 24 saat ərzində).
          </div>

          <button type="submit" disabled={loading} style={btnStyle}>
            {loading ? "Göndərilir..." : "Elanı Göndər →"}
          </button>
        </form>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label style={{ fontSize: 13, fontWeight: 600, color: "rgba(26,26,46,0.65)" }}>{label}</label>
      {children}
    </div>
  );
}

const pageStyle: React.CSSProperties = { minHeight: "100vh", padding: "60px 20px", background: "#F7F5F2", display: "flex", justifyContent: "center" };
const cardStyle: React.CSSProperties = { background: "#fff", borderRadius: 24, padding: "48px 40px", width: "100%", boxShadow: "0 8px 40px rgba(26,26,46,0.08)", border: "1px solid rgba(26,26,46,0.06)", height: "fit-content" };
const titleStyle: React.CSSProperties = { fontFamily: "'Fraunces', serif", fontSize: 28, fontWeight: 900, letterSpacing: "-0.02em", marginBottom: 8 };
const descStyle: React.CSSProperties = { fontSize: 14, color: "rgba(26,26,46,0.5)", lineHeight: 1.6, marginBottom: 4 };
const formStyle: React.CSSProperties = { display: "flex", flexDirection: "column", gap: 18, marginTop: 24 };
const inputStyle: React.CSSProperties = { padding: "12px 14px", borderRadius: 12, border: "1.5px solid rgba(26,26,46,0.1)", background: "#FAFAF9", fontSize: 14, color: "#1A1A2E", outline: "none", width: "100%" };
const btnStyle: React.CSSProperties = { padding: "14px", background: "#1A1A2E", color: "#fff", border: "none", borderRadius: 14, fontSize: 14, fontWeight: 700, cursor: "pointer" };
