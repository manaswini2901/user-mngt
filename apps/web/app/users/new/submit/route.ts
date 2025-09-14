import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const form = await req.formData();
    const firstName = String(form.get('firstName') ?? '').trim();
    const lastName = String(form.get('lastName') ?? '').trim();
    const email = String(form.get('email') ?? '').trim().toLowerCase();
    const phone = String(form.get('phone') ?? '').trim();
    const role = String(form.get('role') ?? '').trim();
    const status = String(form.get('status') ?? '').trim();
    const password = String(form.get('password') ?? '').trim();

    // Read csrf cookie
    const cookieHeader = req.headers.get('cookie') ?? '';
    const csrfMatch = cookieHeader.match(/csrf=([^;]+)/);
    const csrf = csrfMatch ? csrfMatch[1] : '';

    const apiRes = await fetch('http://localhost:3001/api/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-csrf-token': csrf,
        'Accept': 'application/json',
      },
      body: JSON.stringify({ firstName, lastName, email, phone, role, status, password }),
    });

    if (!apiRes.ok) {
      return NextResponse.redirect(new URL('/users/new?error=1', 'http://localhost:3001'));
    }
    return NextResponse.redirect(new URL('/users', 'http://localhost:3001'));
  } catch {
    return NextResponse.redirect(new URL('/users/new?error=1', 'http://localhost:3001'));
  }
}
