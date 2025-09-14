import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';

export default async function DeleteUserPage({ params, searchParams }: { params: { id: string }, searchParams?: { page?: string, q?: string, error?: string } }) {
  const { id } = params;
  const page = searchParams?.page ?? '';
  const q = searchParams?.q ?? '';
  const isError = searchParams?.error === '1';

  // Forward SSR cookies
  const cookieStore = cookies();
  const cookieHeader = cookieStore.toString();
  const res = await fetch(`http://localhost:3001/api/users/${id}`, {
    cache: 'no-store',
    headers: { Cookie: cookieHeader, Accept: 'application/json' },
  });

  if (res.status === 401) redirect('/login');
  if (res.status === 404) return <main className="max-w-xl mx-auto mt-12 p-6 bg-white rounded shadow">User not found.</main>;

  const user = await res.json();

  return (
    <main className="max-w-xl mx-auto mt-12 p-6 bg-white text-gray-900 rounded shadow">
      <h1 className="text-2xl mb-4 font-bold">Delete User</h1>
      {isError && <div className="text-red-600 mb-3">Error deleting user. Please try again.</div>}
      <div className="mb-4">Delete <b>{user.firstName} {user.lastName}</b> (<span className="text-gray-600">{user.email}</span>)?</div>
      <form method="post" action={`/users/${id}/delete/submit`} noValidate className="mb-4">
        <input type="hidden" name="id" value={id} />
        <input type="hidden" name="page" value={page} />
        <input type="hidden" name="q" value={q} />
        <button type="submit" className="bg-red-600 text-white px-4 py-2 rounded mr-2">Delete</button>
        <Link href={`/users?page=${page}&q=${q}`} className="bg-gray-200 px-4 py-2 rounded">Cancel</Link>
      </form>
    </main>
  );
}
