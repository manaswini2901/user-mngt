
import { NextResponse } from 'next/server';

function getCookie(name: string, cookieHeader: string) {
  const m = cookieHeader.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  return m ? decodeURIComponent(m[1]) : '';
}

export async function POST(req: Request) {
  const form = await req.formData();
  const id = String(form.get('id') ?? '');
  const page = String(form.get('page') ?? '1');
  const q = String(form.get('q') ?? '');
  const origin = new URL(req.url).origin;

  // Forward the browser cookies to the API (session)
  const cookieHeader = req.headers.get('cookie') ?? '';
  // CSRF header must match the csrf cookie
  const csrf = getCookie('csrf', cookieHeader);

  // DEBUG (optional): see what we’re sending
  // console.log('[delete] id', id, 'csrf?', Boolean(csrf), 'cookie?', Boolean(cookieHeader));

  const apiRes = await fetch(`http://localhost:3001/api/users/${id}`, {
    method: 'DELETE',
    headers: {
      Cookie: cookieHeader,
      'x-csrf-token': csrf,
      Accept: 'application/json',
    },
  });

  if (!apiRes.ok) {
    // Log details to the terminal to see exact cause (401/403/404)
    const body = await apiRes.text().catch(() => '');
    console.error('[delete failed]', apiRes.status, body);
    return NextResponse.redirect(
      new URL(`/users/${id}/delete?error=1&page=${page}&q=${encodeURIComponent(q)}`, origin),
    );
  }

  return NextResponse.redirect(
    new URL(`/users?page=${page}&q=${encodeURIComponent(q)}`, origin),
  );
}
