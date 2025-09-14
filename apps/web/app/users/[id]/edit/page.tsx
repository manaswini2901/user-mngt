import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';

export default async function EditUserPage({ params, searchParams }: { params: { id: string }, searchParams?: { page?: string, q?: string, error?: string } }) {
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
      <h1 className="text-2xl mb-4 font-bold">Edit User</h1>
      {isError && <div className="text-red-600 mb-3">Please fill all required fields correctly.</div>}
      <form method="post" action={`/users/${id}/edit/submit`} noValidate className="space-y-4">
        <input type="hidden" name="page" value={page} />
        <input type="hidden" name="q" value={q} />
        <div className="flex gap-4">
          <input name="firstName" defaultValue={user.firstName} placeholder="First Name" className="border rounded p-2 w-1/2" required />
          <input name="lastName" defaultValue={user.lastName} placeholder="Last Name" className="border rounded p-2 w-1/2" required />
        </div>
        <input name="email" type="email" defaultValue={user.email} placeholder="Email" className="border rounded p-2 w-full" required />
        <input name="phone" defaultValue={user.phone} placeholder="Phone" className="border rounded p-2 w-full" required />
        <div className="flex gap-4">
          <select name="role" defaultValue={user.role} className="border rounded p-2 w-1/2" required>
            <option value="ADMIN">ADMIN</option>
            <option value="USER">USER</option>
          </select>
          <select name="status" defaultValue={user.status} className="border rounded p-2 w-1/2" required>
            <option value="ACTIVE">ACTIVE</option>
            <option value="INACTIVE">INACTIVE</option>
          </select>
        </div>
        <input name="password" type="password" placeholder="Change Password (leave blank to keep)" className="border rounded p-2 w-full" />
        <div className="flex gap-4 mt-4">
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Save Changes</button>
          <Link href={`/users?page=${page}&q=${q}`} className="bg-gray-200 px-4 py-2 rounded">Cancel</Link>
        </div>
      </form>
    </main>
  );
}
