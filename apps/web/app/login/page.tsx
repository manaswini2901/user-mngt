import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';

type SP = Record<string, string | string[] | undefined>;

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<SP>;
}) {
  // Await the search params
  const sp = await searchParams;
  const errParam = sp?.error;
  const isError =
    (typeof errParam === 'string' && errParam === '1') ||
    (Array.isArray(errParam) && errParam[0] === '1');

  // Await cookies() for Next.js App Router
  const cookieStore = await cookies();
  const cookieHeader = cookieStore.toString();
  const probe = await fetch('http://localhost:3001/api/users?page=1', {
    cache: 'no-store',
    headers: { Cookie: cookieHeader, Accept: 'application/json' },
  });
  if (probe.ok) redirect('/users');

  return (
    <main className="min-h-screen grid place-items-center bg-black">
      <form
  method="post"
  action="/login/submit"
  noValidate
  className="w-[420px] rounded-xl bg-white text-gray-900 p-6 shadow"
      >
        <h1 className="text-2xl mb-4 font-bold">Login</h1>

        {isError && (
          <div className="text-red-600 mb-3">Invalid email or password</div>
        )}

        <input
          name="email"
          type="email"
          placeholder="test@example.com"
          className="w-full border rounded p-2 mb-3"
          required
        />
        <input
          name="password"
          type="password"
          placeholder="password123"
          className="w-full border rounded p-2 mb-4"
          required
        />
        <button
          type="submit"
          className="rounded bg-blue-600 px-4 py-2 text-white"
        >
          Login
        </button>
      </form>
    </main>
  );
}
