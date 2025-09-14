import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const form = await req.formData();
    const id = String(form.get('id') ?? '').trim();
    const page = String(form.get('page') ?? '').trim();
    const q = String(form.get('q') ?? '').trim();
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

    // Build PATCH body
    const body: any = { firstName, lastName, email, phone, role, status };
    if (password) body.password = password;

    const apiRes = await fetch(`http://localhost:3001/api/users/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-csrf-token': csrf,
        'Accept': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!apiRes.ok) {
      return NextResponse.redirect(new URL(`/users/${id}/edit?error=1&page=${page}&q=${q}`, 'http://localhost:3001'));
    }
    return NextResponse.redirect(new URL(`/users?page=${page}&q=${q}`, 'http://localhost:3001'));
  } catch {
    // fallback error
    const id = String((await req.formData()).get('id') ?? '').trim();
    const page = String((await req.formData()).get('page') ?? '').trim();
    const q = String((await req.formData()).get('q') ?? '').trim();
    return NextResponse.redirect(new URL(`/users/${id}/edit?error=1&page=${page}&q=${q}`, 'http://localhost:3001'));
  }
}
