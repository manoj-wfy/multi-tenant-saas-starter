import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Multi-Tenant SaaS</h1>
      <p className="text-gray-500 mb-8 text-lg">Secure your app with JWT authentication and RBAC.</p>
      <div className="flex gap-4">
        <Link href="/login" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700">
          Login
        </Link>
        <Link href="/register" className="bg-white text-blue-600 border border-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-50">
          Register
        </Link>
      </div>
    </main>
  );
}