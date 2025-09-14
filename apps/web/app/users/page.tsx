import { redirect } from 'next/navigation';

async function fetchUsers(page: number, q?: string) {
  const params = new URLSearchParams({ page: String(page) });
  if (q) params.append('q', q);
  // Forward SSR cookies
  const { cookies } = await import('next/headers');
  const cookieStore = cookies();
  const cookieHeader = cookieStore.toString();
  const res = await fetch(`http://localhost:3001/api/users?${params.toString()}`, {
    credentials: 'include',
    cache: 'no-store',
    headers: { Cookie: cookieHeader, Accept: 'application/json' },
  });
  if (res.status === 401) {
    redirect('/login');
  }
  return res.json();
}

export default async function UsersPage({
  searchParams,
}: {
  searchParams?: { page?: string; q?: string; ok?: string };
}) {
  const ok = searchParams?.ok;
  const page = Math.max(Number(searchParams?.page ?? 1), 1);
  const q = searchParams?.q ?? '';
  const { items = [], total = 0 } = await fetchUsers(page, q);

  // Pagination helpers
  const pageSize = 10;
  const totalPages = Math.max(Math.ceil(total / pageSize), 1);
  const hasPrev = page > 1;
  const hasNext = page < totalPages;
  const makeHref = (p: number) => `/users?page=${p}&q=${q}`;

  return (
    <main className="min-h-screen bg-neutral-900 py-8">
      <section className="mx-auto w-[min(1100px,95vw)] rounded-2xl bg-white p-6 shadow-xl ring-1 ring-black/5 text-gray-900">
        {/* ✅ Success banner */}
        {ok && (
          <div className="mb-4 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 px-4 py-2">
            {ok === 'created' && '✅ User created.'}
            {ok === 'updated' && '✅ User updated.'}
            {ok === 'deleted' && '✅ User deleted.'}
          </div>
        )}
        <form method="GET" action="/users" className="mb-4 flex items-center gap-3">
          <input
            name="q"
            defaultValue={q}
            placeholder="Search users…"
            className="flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
          <input type="hidden" name="page" value="1" />
          <button
            className="rounded-lg bg-blue-600 px-4 py-2 text-white shadow hover:bg-blue-700"
          >
            Search
          </button>
          <a
            href="/users/new"
            className="rounded-lg bg-emerald-600 px-4 py-2 text-white shadow hover:bg-emerald-700"
          >
            New User
          </a>
        </form>

        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-left text-gray-700">
              <tr>
                <th className="p-3 font-semibold">Name</th>
                <th className="p-3 font-semibold">Email</th>
                <th className="p-3 font-semibold">Phone</th>
                <th className="p-3 font-semibold">Role</th>
                <th className="p-3 font-semibold">Status</th>
                <th className="p-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="text-gray-800">
              {items.length === 0 ? (
                <tr>
                  <td className="p-4 text-gray-500" colSpan={6}>No users found.</td>
                </tr>
              ) : (
                items.map((u: any) => (
                  <tr key={u.id} className="border-t hover:bg-gray-50">
                    <td className="p-3">{u.firstName} {u.lastName}</td>
                    <td className="p-3">{u.email}</td>
                    <td className="p-3">{u.phone}</td>
                    <td className="p-3">{u.role}</td>
                    <td className="p-3">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                        u.status === 'ACTIVE'
                          ? 'bg-emerald-100 text-emerald-700 ring-1 ring-emerald-600/20'
                          : 'bg-gray-200 text-gray-700 ring-1 ring-gray-500/20'
                      }`}>
                        {u.status}
                      </span>
                    </td>
                    <td className="p-3">
                      <a className="text-blue-600 hover:underline mr-3" href={`/users/${u.id}/edit?page=${page}&q=${q}`}>Edit</a>
                      <a className="text-red-600 hover:underline" href={`/users/${u.id}/delete?page=${page}&q=${q}`}>Delete</a>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex items-center gap-3 text-gray-700">
          <a
            aria-disabled={!hasPrev}
            className={`rounded-lg border px-3 py-1 ${
              hasPrev ? 'hover:bg-gray-50' : 'pointer-events-none opacity-50'
            }`}
            href={hasPrev ? makeHref(page - 1) : '#'}
          >
            Previous
          </a>
          <span className="text-sm">Page {page} of {totalPages}</span>
          <a
            aria-disabled={!hasNext}
            className={`rounded-lg border px-3 py-1 ${
              hasNext ? 'hover:bg-gray-50' : 'pointer-events-none opacity-50'
            }`}
            href={hasNext ? makeHref(page + 1) : '#'}
          >
            Next
          </a>
        </div>
      </section>
    </main>
  );
}
