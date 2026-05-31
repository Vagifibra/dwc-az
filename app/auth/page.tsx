"use client";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";

export default function AuthPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/";

  const [step, setStep] = useState<"email" | "otp">("email");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const supabase = createClient();

  async function handleSendOtp(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setError("");

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: true,
        data: { name: name || email.split("@")[0] },
      },
    });

    setLoading(false);
    if (error) {
      setError("Email göndərilmədi: " + error.message);
    } else {
      setStep("otp");
    }
  }

  async function handleVerifyOtp(e: React.FormEvent) {
    e.preventDefault();
    if (!otp) return;
    setLoading(true);
    setError("");

    const { data, error } = await supabase.auth.verifyOtp({
      email,
      token: otp,
      type: "email",
    });

    if (error) {
      setLoading(false);
      setError("Kod səhvdir və ya vaxtı keçib. Yenidən cəhd edin.");
      return;
    }

    if (data.user) {
      // İstifadəçini users cədvəlinə əlavə et
      const { data: existing } = await supabase
        .from("users")
        .select("id")
        .eq("id", data.user.id)
        .single();

      if (!existing) {
        await supabase.from("users").insert({
          id: data.user.id,
          email: data.user.email!,
          name: data.user.user_metadata?.name || email.split("@")[0],
          role: "member",
        });
      }
    }

    setLoading(false);
    router.push(next);
    router.refresh();
  }

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <Link href="/" style={logoStyle}>
          DWC<span style={{ color: "#FF6B35" }}>.</span>AZ
        </Link>

        {step === "email" ? (
          <>
            <h1 style={titleStyle}>Xoş gəldiniz</h1>
            <p style={descStyle}>
              Email ünvanınızı daxil edin — sizə 6 rəqəmli giriş kodu göndərəcəyik.
            </p>
            <form onSubmit={handleSendOtp} style={formStyle}>
              <Field label="Adınız">
                <input
                  style={inputStyle}
                  type="text"
                  placeholder="Ad Soyad"
                  value={name}
                  onChange={e => setName(e.target.value)}
                />
              </Field>
              <Field label="Email ünvanı *">
                <input
                  style={inputStyle}
                  type="email"
                  placeholder="siz@email.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
              </Field>
              {error && <div style={errorStyle}>{error}</div>}
              <button type="submit" disabled={loading || !email} style={btnStyle}>
                {loading ? "Göndərilir..." : "Kod Göndər →"}
              </button>
            </form>
          </>
        ) : (
          <>
            <h1 style={titleStyle}>Kodu daxil edin</h1>
            <p style={descStyle}>
              <strong>{email}</strong> ünvanına 6 rəqəmli kod göndərdik.
            </p>
            <form onSubmit={handleVerifyOtp} style={formStyle}>
              <Field label="6 rəqəmli kod *">
                <input
                  style={{ ...inputStyle, fontSize: 24, letterSpacing: "0.3em", textAlign: "center", fontWeight: 700 }}
                  type="text"
                  placeholder="000000"
                  value={otp}
                  onChange={e => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  maxLength={6}
                  required
                  autoFocus
                />
              </Field>
              {error && <div style={errorStyle}>{error}</div>}
              <button type="submit" disabled={loading || otp.length !== 6} style={btnStyle}>
                {loading ? "Yoxlanılır..." : "Daxil ol →"}
              </button>
              <button
                type="button"
                style={backBtnStyle}
                onClick={() => { setStep("email"); setOtp(""); setError(""); }}
              >
                ← Emaili dəyiş
              </button>
            </form>
          </>
        )}

        <div style={{ marginTop: 16, padding: "14px 16px", background: "rgba(37,211,102,0.06)", border: "1px solid rgba(37,211,102,0.15)", borderRadius: 12 }}>
          <p style={{ fontSize: 13, color: "rgba(26,26,46,0.5)", textAlign: "center" }}>
            Hələ qruplara qoşulmamısınız? →{" "}
            <a href="https://chat.whatsapp.com/BNnTlyT8btR4ZhxKNMc6FN" target="_blank" rel="noopener noreferrer" style={{ color: "#25D366", fontWeight: 700 }}>
              WhatsApp Community
            </a>
          </p>
        </div>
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

const pageStyle: React.CSSProperties = {
  minHeight: "100vh", display: "flex", alignItems: "center",
  justifyContent: "center", padding: "40px 20px",
  background: "linear-gradient(135deg, #F7F5F2 0%, #F0EDE8 100%)",
};
const cardStyle: React.CSSProperties = {
  background: "#fff", borderRadius: 24, padding: "48px 40px",
  width: "100%", maxWidth: 440,
  boxShadow: "0 8px 48px rgba(26,26,46,0.1)",
  border: "1px solid rgba(26,26,46,0.06)",
  display: "flex", flexDirection: "column", gap: 8,
};
const logoStyle: React.CSSProperties = {
  fontFamily: "'Fraunces', serif", fontSize: 22, fontWeight: 900,
  color: "#1A1A2E", letterSpacing: "-0.02em", marginBottom: 8, display: "block",
};
const titleStyle: React.CSSProperties = {
  fontFamily: "'Fraunces', serif", fontSize: 28, fontWeight: 900,
  letterSpacing: "-0.02em", color: "#1A1A2E", marginTop: 4,
};
const descStyle: React.CSSProperties = {
  fontSize: 14, color: "rgba(26,26,46,0.5)", lineHeight: 1.6, marginBottom: 4,
};
const formStyle: React.CSSProperties = {
  display: "flex", flexDirection: "column", gap: 16, marginTop: 8,
};
const inputStyle: React.CSSProperties = {
  padding: "12px 16px", borderRadius: 12, fontSize: 14,
  border: "1.5px solid rgba(26,26,46,0.12)", background: "#FAFAF9",
  outline: "none", color: "#1A1A2E", width: "100%",
};
const btnStyle: React.CSSProperties = {
  padding: "14px", background: "#1A1A2E", color: "#fff",
  border: "none", borderRadius: 14, fontSize: 14, fontWeight: 700,
  cursor: "pointer", marginTop: 4,
};
const backBtnStyle: React.CSSProperties = {
  padding: "10px", background: "transparent",
  border: "1.5px solid rgba(26,26,46,0.12)", borderRadius: 12,
  fontSize: 13, fontWeight: 600, color: "rgba(26,26,46,0.5)", cursor: "pointer",
};
const errorStyle: React.CSSProperties = {
  padding: "12px 16px", background: "rgba(252,70,107,0.08)",
  border: "1px solid rgba(252,70,107,0.2)", borderRadius: 12,
  fontSize: 13, color: "#FC466B",
};
