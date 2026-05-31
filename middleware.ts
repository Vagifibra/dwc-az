import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });
  const path = request.nextUrl.pathname;

  // Auth səhifəsi həmişə açıqdır
  if (path === "/auth" || path.startsWith("/auth/")) {
    return supabaseResponse;
  }

  // Supabase key yoxdursa middleware-i keç
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return supabaseResponse;
  }

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() { return request.cookies.getAll(); },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const { data: { user } } = await supabase.auth.getUser();

  // Admin qoruması
  if (path.startsWith("/admin")) {
    if (!user) {
      return NextResponse.redirect(new URL("/auth?next=/admin", request.url));
    }
    const { data: adminRole } = await supabase
      .from("admin_roles")
      .select("level")
      .eq("user_id", user.id)
      .single();

    if (!adminRole) {
      return NextResponse.redirect(new URL("/?error=unauthorized", request.url));
    }
  }

  // Profil / Elan qoruması
  if (path.startsWith("/profile") || path.startsWith("/submit-job")) {
    if (!user) {
      return NextResponse.redirect(new URL(`/auth?next=${path}`, request.url));
    }
  }

  return supabaseResponse;
}

export const config = {
  matcher: ["/admin/:path*", "/profile/:path*", "/submit-job/:path*", "/auth/:path*", "/auth"],
};
