// proxy.ts (Next.js 16 name for middleware) - runs BEFORE /admin pages load.
// No valid Supabase login session  ->  redirected to /admin/login.
import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isLoginPage = pathname === '/admin/login';

  let response = NextResponse.next({ request });
  let userEmail: string | null = null;

  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (url && key) {
      const supabase = createServerClient(url, key, {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
            response = NextResponse.next({ request });
            cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
          },
        },
      });

      // getUser() verifies the token with Supabase (safer than getSession())
      const { data } = await supabase.auth.getUser();
      userEmail = data.user?.email ?? null;
    }
  } catch (err) {
    console.error('Admin auth check failed:', err);
  }

  // Optional extra lock: ADMIN_EMAILS="a@x.com,b@y.com" in .env.local
  const allowed = (process.env.ADMIN_EMAILS || '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  const isAdmin = !!userEmail && (allowed.length === 0 || allowed.includes(userEmail.toLowerCase()));

  if (!isAdmin && !isLoginPage) {
    return NextResponse.redirect(new URL('/admin/login', request.url));
  }
  if (isAdmin && isLoginPage) {
    return NextResponse.redirect(new URL('/admin', request.url));
  }
  return response;
}

export const config = {
  matcher: ['/admin', '/admin/:path*'],
};
