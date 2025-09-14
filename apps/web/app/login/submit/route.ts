import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  // Redirect direct GETs to /login
  return NextResponse.redirect(new URL('/login', 'http://localhost:3001'));
}

export async function POST(req: Request) {
  try {
    const form = await req.formData();
    const email = String(form.get('email') ?? '');
    const password = String(form.get('password') ?? '');

    // Forward to backend
  const apiRes = await fetch('http://localhost:3001/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ email, password }),
      credentials: 'include',
    });

    if (!apiRes.ok) {
      return NextResponse.redirect(new URL('/login?error=1', 'http://localhost:3001'));
    }

    // Copy Set-Cookie from backend
    const setCookie = apiRes.headers.get('set-cookie') ?? '';
    const res = NextResponse.redirect(new URL('/users', 'http://localhost:3001'));
    if (setCookie) res.headers.set('Set-Cookie', setCookie);
    return res;
  } catch {
    return NextResponse.redirect(new URL('/login?error=1', 'http://localhost:3001'));
  }
}
