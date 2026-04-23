import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { useAuth } from '../../contexts/AuthContext';
import Spinner from '../../components/ui/Spinner';

const KpiCard = ({ label, value, sublabel, iconColor, iconPath }) => (
  <div className="kpi-card flex flex-col gap-4">
    <div className="flex items-center justify-between">
      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{label}</p>
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${iconColor}`}>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d={iconPath} />
        </svg>
      </div>
    </div>
    <div>
      <p className="text-3xl font-bold text-slate-900">{value}</p>
      {sublabel && <p className="text-xs text-slate-400 mt-1">{sublabel}</p>}
    </div>
  </div>
);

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
        allocated:      allocated.data.data.length,
        empty:          empty.data.data.filter((r) => !r.isFull).length,
        pendingApps:    apps.data.data.filter((a) => a.status === 'pending').length,
        pendingCanteen: canteen.data.data.filter((c) => c.status === 'pending').length,
        pendingGym:     gym.data.data.filter((g) => g.status === 'pending').length,
      });
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Spinner size="lg" />
    </div>
  );

  const kpiCards = [
    {
      label:     'Allocated Rooms',
      value:     stats?.allocated ?? 0,
      sublabel:  'Rooms with students',
      iconColor: 'bg-blue-50 text-blue-600',
      iconPath:  'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
    },
    {
      label:     'Empty Rooms',
      value:     stats?.empty ?? 0,
      sublabel:  'Available for booking',
      iconColor: 'bg-slate-100 text-slate-600',
      iconPath:  'M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z',
    },
    {
      label:     'Pending Applications',
      value:     stats?.pendingApps ?? 0,
      sublabel:  'Awaiting approval',
      iconColor: 'bg-amber-50 text-amber-600',
      iconPath:  'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
    },
    {
      label:     'Pending Canteen',
      value:     stats?.pendingCanteen ?? 0,
      sublabel:  'Meal plan requests',
      iconColor: 'bg-orange-50 text-orange-600',
      iconPath:  'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    },
    {
      label:     'Pending Gym',
      value:     stats?.pendingGym ?? 0,
      sublabel:  'Gym access requests',
      iconColor: 'bg-emerald-50 text-emerald-600',
      iconPath:  'M4.5 12h15m-7.5-7.5v15',
    },
  ];

  const actions = [
    { to: '/manager/applications', label: 'Applications',       desc: 'Review hostel applications',    icon: '📋' },
    { to: '/manager/allocated',    label: 'Allocated Rooms',    desc: 'View occupied rooms',            icon: '🏠' },
    { to: '/manager/empty',        label: 'Empty Rooms',        desc: 'Unlock rooms for booking',       icon: '🔓' },
    { to: '/manager/canteen',      label: 'Canteen Memberships',desc: 'Approve meal plan requests',     icon: '🍽️' },
    { to: '/manager/gym',          label: 'Gym Memberships',    desc: 'Manage gym access requests',     icon: '💪' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">

      {/* Welcome row */}
      <div className="mb-8">
        <h2 className="page-title">Welcome back, {user?.firstName}</h2>
        <p className="page-subtitle">{user?.hostel?.name || 'Hostel Manager'} — here's your overview.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
        {kpiCards.map((card) => (
          <KpiCard key={card.label} {...card} />
        ))}
      </div>

      {/* Divider */}
      <div className="border-t border-slate-200 mb-8" />

      {/* Management Actions */}
      <div className="section-header">
        <div>
          <h2 className="page-title">Management</h2>
          <p className="page-subtitle">Navigate to key sections</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {actions.map((a) => (
          <Link key={a.to} to={a.to} className="card-hover group">
            <div className="text-2xl mb-3">{a.icon}</div>
            <h3 className="font-semibold text-slate-800 group-hover:text-brand-700 transition-colors text-sm">
              {a.label}
            </h3>
            <p className="text-xs text-slate-500 mt-1">{a.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
