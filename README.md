# DWC.AZ — Qurulum Təlimatı

## 🚀 Addım-addım qurulum

---

### 1. Supabase Qurulumu

1. **[supabase.com](https://supabase.com)** → "New Project" → Ad: `dwc-az`
2. Dashboard açıldıqdan sonra **SQL Editor** → `supabase-schema.sql` faylının içindəkiləri yapışdırın → **Run**
3. **Settings → API** bölməsindən aşağıdakıları kopyalayın:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY`
4. **Authentication → Email** bölməsindən **"Enable email confirmations"** seçimini **AÇIN**

---

### 2. Resend Qurulumu (Email)

1. **[resend.com](https://resend.com)** → Qeydiyyat → **API Keys** → "Create API Key"
2. `RESEND_API_KEY` olaraq kopyalayın
3. Domain doğrulaması sonradan edilə bilər (ilk versiyada Resend-in öz domenindən göndərir)

---

### 3. Layihəni Yükləyin

```bash
# Bu qovluğa keçin
cd dwc-az

# Asılılıqları yükləyin
npm install

# .env.local faylını yaradın
cp .env.local.example .env.local
# .env.local faylını açın və dəyərləri doldurun
```

---

### 4. Local İşə Salın

```bash
npm run dev
# http://localhost:3000 — açılacaq
```

---

### 5. İlk Super Admin

1. `http://localhost:3000/auth` — email ilə qeydiyyatdan keçin
2. Supabase Dashboard → **Table Editor** → `auth.users` — öz UUID-nizi tapın
3. **SQL Editor**-də işlədin:
```sql
insert into public.admin_roles (user_id, level)
values ('SIZIN-UUID-BURADA', 'super');
```
4. `http://localhost:3000/admin` — artıq giriş edə bilərsiniz ✓

---

### 6. Vercel Deploy

```bash
# Vercel CLI yükləyin (bir dəfə)
npm i -g vercel

# Deploy edin
vercel

# Environment variables əlavə edin
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
vercel env add SUPABASE_SERVICE_ROLE_KEY
vercel env add RESEND_API_KEY
vercel env add NEXT_PUBLIC_APP_URL
```

**Supabase → Authentication → URL Configuration:**
- Site URL: `https://dwc-az.vercel.app`
- Redirect URLs: `https://dwc-az.vercel.app/auth/callback`

---

## 📁 Fayl Strukturu

```
dwc-az/
├── app/
│   ├── auth/           # Giriş / Qeydiyyat
│   ├── admin/          # Admin panel (qorunmuş)
│   │   ├── jobs/       # Elan idarəsi
│   │   ├── events/     # Tədbir idarəsi
│   │   ├── members/    # Üzv idarəsi
│   │   └── newsletter/ # Newsletter idarəsi
│   ├── jobs/           # İş elanları
│   ├── events/         # Tədbirlər
│   ├── groups/         # Qruplar
│   ├── resources/      # Resurslar
│   ├── profile/        # Üzv profili
│   └── submit-job/     # Elan yerləşdir
├── components/
│   └── Navbar.tsx
├── lib/supabase/
│   ├── client.ts       # Browser client
│   └── server.ts       # Server client
├── types/
│   └── index.ts        # TypeScript types
├── middleware.ts        # Auth qoruması
└── supabase-schema.sql # DB strukturu
```

---

## 🔒 Admin Səlahiyyətləri

| Əməliyyat | Editor | Super Admin |
|-----------|--------|-------------|
| Elan təsdiqi | ✓ | ✓ |
| Tədbir yaratma | ✓ | ✓ |
| Newsletter göndərmə | ✓ | ✓ |
| Admin əlavə etmə | ✗ | ✓ |
| Admin silmə | ✗ | ✓ |
| Üzv silmə | ✗ | ✓ |

---

## 📱 Flutter Hazırlığı

API endpointlər `app/api/` altında REST formatında yazılacaq.
Supabase Flutter SDK: `supabase_flutter: ^2.0.0`
Auth token-lar avtomatik sinxronizasiya olunur.
