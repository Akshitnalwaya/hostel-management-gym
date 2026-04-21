import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { useAuth } from '../../contexts/AuthContext';
import Spinner from '../../components/ui/Spinner';

export default function ManagerDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/managers/rooms/allocated'),
      api.get('/managers/rooms/empty'),
      api.get('/applications'),
      api.get('/canteen'),
      api.get('/gym'),
    ]).then(([allocated, empty, apps, canteen, gym]) => {
      setStats({
        allocated: allocated.data.data.length,
        empty: empty.data.data.filter(r => !r.isFull).length,
        pendingApps: apps.data.data.filter(a => a.status === 'pending').length,
        pendingCanteen: canteen.data.data.filter(c => c.status === 'pending').length,
        pendingGym: gym.data.data.filter(g => g.status === 'pending').length,
      });
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex items-center justify-center min-h-screen"><Spinner size="lg" /></div>;

  const statCards = [
    { label: 'Allocated Rooms', value: stats?.allocated ?? 0, color: 'text-brand-700', bg: 'bg-brand-50' },
    { label: 'Empty Rooms', value: stats?.empty ?? 0, color: 'text-slate-700', bg: 'bg-slate-50' },
    { label: 'Pending Applications', value: stats?.pendingApps ?? 0, color: 'text-amber-700', bg: 'bg-amber-50' },
    { label: 'Pending Canteen', value: stats?.pendingCanteen ?? 0, color: 'text-orange-700', bg: 'bg-orange-50' },
    { label: 'Pending Gym', value: stats?.pendingGym ?? 0, color: 'text-emerald-700', bg: 'bg-emerald-50' },
  ];

  const actions = [
    { to: '/manager/applications', label: 'Applications', desc: 'Review hostel applications', icon: '📋' },
    { to: '/manager/allocated', label: 'Allocated Rooms', desc: 'View occupied rooms', icon: '🏠' },
    { to: '/manager/empty', label: 'Empty Rooms', desc: 'Unlock rooms for booking', icon: '🔓' },
    { to: '/manager/canteen', label: 'Canteen Memberships', desc: 'Approve meal plan requests', icon: '🍽️' },
    { to: '/manager/gym', label: 'Gym Memberships', desc: 'Manage gym access requests', icon: '💪' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="card mb-8 bg-gradient-to-br from-slate-800 to-slate-900 text-white border-0 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-brand-400 blur-3xl" />
        </div>
        <div className="relative z-10">
          <p className="text-slate-400 text-sm mb-1">Manager Portal</p>
          <h1 className="text-2xl font-bold">{user?.firstName} {user?.lastName}</h1>
          <p className="text-slate-400 text-sm mt-1">{user?.hostel?.name || 'Hostel Manager'}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
        {statCards.map((s) => (
          <div key={s.label} className={`stat-card ${s.bg}`}>
            <p className={`text-3xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-slate-500 text-xs font-medium">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="section-header">
        <h2 className="page-title">Management</h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
