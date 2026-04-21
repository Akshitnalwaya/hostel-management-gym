import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { useAuth } from '../../contexts/AuthContext';
import Spinner from '../../components/ui/Spinner';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/dashboard').then(({ data }) => setStats(data.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex items-center justify-center min-h-screen"><Spinner size="lg" /></div>;

  const statCards = [
    { label: 'Total Students', value: stats?.totalStudents ?? 0, color: 'text-brand-700', bg: 'bg-brand-50', icon: '👥' },
    { label: 'Total Managers', value: stats?.totalManagers ?? 0, color: 'text-slate-700', bg: 'bg-slate-50', icon: '👔' },
    { label: 'Total Hostels', value: stats?.totalHostels ?? 0, color: 'text-violet-700', bg: 'bg-violet-50', icon: '🏢' },
    { label: 'Total Rooms', value: stats?.totalRooms ?? 0, color: 'text-sky-700', bg: 'bg-sky-50', icon: '🚪' },
    { label: 'Pending Applications', value: stats?.pendingApplications ?? 0, color: 'text-amber-700', bg: 'bg-amber-50', icon: '📋' },
    { label: 'Pending Canteen', value: stats?.pendingCanteen ?? 0, color: 'text-orange-700', bg: 'bg-orange-50', icon: '🍽️' },
    { label: 'Pending Gym', value: stats?.pendingGym ?? 0, color: 'text-emerald-700', bg: 'bg-emerald-50', icon: '💪' },
  ];

  const actions = [
    { to: '/admin/managers', label: 'Manage Managers', desc: 'View, add & remove managers', icon: '👔' },
    { to: '/admin/managers/create', label: 'Add Manager', desc: 'Create a new manager account', icon: '➕' },
    { to: '/admin/students', label: 'All Students', desc: 'Search and view all students', icon: '👥' },
    { to: '/admin/memberships', label: 'Memberships', desc: 'View all canteen & gym memberships', icon: '🎫' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="card mb-8 bg-gradient-to-br from-brand-700 via-brand-800 to-slate-900 text-white border-0 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-10 -right-10 w-64 h-64 rounded-full bg-gold blur-3xl" />
        </div>
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <p className="text-brand-200 text-sm mb-1">System Administrator</p>
            <h1 className="text-2xl font-bold">{user?.firstName} {user?.lastName}</h1>
            <p className="text-brand-300 text-sm mt-1">{user?.email}</p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-3xl">🛡️</div>
        </div>
      </div>

      {/* Stats */}
      <h2 className="page-title mb-4">System Overview</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 mb-8">
        {statCards.map((s) => (
          <div key={s.label} className={`stat-card ${s.bg} text-center`}>
            <p className="text-2xl mb-1">{s.icon}</p>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-slate-500 text-xs font-medium">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Actions */}
      <h2 className="page-title mb-4">Admin Actions</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {actions.map((a) => (
          <Link key={a.to} to={a.to} className="card-hover group">
            <div className="text-3xl mb-3">{a.icon}</div>
            <h3 className="font-semibold text-slate-900 group-hover:text-brand-700 transition-colors">{a.label}</h3>
            <p className="text-sm text-slate-500 mt-1">{a.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
