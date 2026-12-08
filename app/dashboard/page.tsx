'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');

    if (!token || !userStr) {
      router.push('/login');
      return;
    }
    setUser(JSON.parse(userStr));
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/login');
  };

  // Role ke hisaab se description aur color return karne wala function
  const getRoleDetails = (role: string) => {
    switch (role?.toLowerCase()) {
      case 'superadmin':
        return { 
          color: 'bg-red-100 text-red-700', 
          desc: 'Absolute control. You can manage platform settings, create Admins, and access all data.' 
        };
      case 'admin':
        return { 
          color: 'bg-purple-100 text-purple-700', 
          desc: 'You can manage users, create Auditors and Viewers, but cannot modify Super Admin settings.' 
        };
      case 'auditor':
        return { 
          color: 'bg-blue-100 text-blue-700', 
          desc: 'You can view all data and generate reports, but you cannot modify records or manage users.' 
        };
      case 'viewer':
      default:
        return { 
          color: 'bg-gray-100 text-gray-700', 
          desc: 'You have read-only access to the dashboard. You cannot modify any data.' 
        };
    }
  };

  if (!user) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  const roleDetails = getRoleDetails(user.role);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-5xl mx-auto">
        {/* Top Navbar */}
        <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm mb-8">
          <div>
            <h1 className="text-xl font-bold text-gray-800">SaaS Dashboard</h1>
            <p className="text-sm text-gray-500">Welcome, {user.email}</p>
          </div>
          <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-600">
            Logout
          </button>
        </div>

        {/* Dashboard Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Your Role & Permissions</h2>
            <span className={`inline-block px-3 py-1 rounded-full text-sm font-bold uppercase ${roleDetails.color}`}>
              {user.role}
            </span>
            <p className="text-sm text-gray-600 mt-4 leading-relaxed">
              {roleDetails.desc}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Account Info</h2>
            <p className="text-sm text-gray-600 mb-2"><strong>Email:</strong> {user.email}</p>
            <p className="text-sm text-gray-600"><strong>User ID:</strong> {user.id}</p>
          </div>
        </div>
      </div>
    </div>
  );
}