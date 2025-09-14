import Link from 'next/link';

export default function NewUserPage({ searchParams }: { searchParams?: { error?: string } }) {
  const isError = searchParams?.error === '1';
  return (
    <main className="max-w-xl mx-auto mt-12 p-6 bg-white text-gray-900 rounded shadow">
      <h1 className="text-2xl mb-4 font-bold">New User</h1>
      {isError && <div className="text-red-600 mb-3">Please fill all required fields correctly.</div>}
      <form method="post" action="/users/new/submit" noValidate className="space-y-4">
        <div className="flex gap-4">
          <input name="firstName" placeholder="First Name" className="border rounded p-2 w-1/2" required />
          <input name="lastName" placeholder="Last Name" className="border rounded p-2 w-1/2" required />
        </div>
        <input name="email" type="email" placeholder="Email" className="border rounded p-2 w-full" required />
        <input name="phone" placeholder="Phone" className="border rounded p-2 w-full" required />
        <div className="flex gap-4">
          <select name="role" className="border rounded p-2 w-1/2" required>
            <option value="">Role</option>
            <option value="ADMIN">ADMIN</option>
            <option value="USER">USER</option>
          </select>
          <select name="status" className="border rounded p-2 w-1/2" required>
            <option value="">Status</option>
            <option value="ACTIVE">ACTIVE</option>
            <option value="INACTIVE">INACTIVE</option>
          </select>
        </div>
        <input name="password" type="password" placeholder="Password" className="border rounded p-2 w-full" required />
        <div className="flex gap-4 mt-4">
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Create User</button>
          <Link href="/users" className="bg-gray-200 px-4 py-2 rounded">Cancel</Link>
        </div>
      </form>
    </main>
  );
}
