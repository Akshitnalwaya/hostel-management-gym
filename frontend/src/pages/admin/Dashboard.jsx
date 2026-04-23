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

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/dashboard')
      .then(({ data }) => setStats(data.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Spinner size="lg" />
    </div>
  );

  const kpiCards = [
    {
      label: 'Total Students',
      value: stats?.totalStudents ?? 0,
      sublabel: 'Registered students',
      iconColor: 'bg-blue-50 text-blue-600',
      iconPath: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z',
    },
    {
      label: 'Total Managers',
      value: stats?.totalManagers ?? 0,
      sublabel: 'Active managers',
      iconColor: 'bg-violet-50 text-violet-600',
      iconPath: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
    },
    {
      label: 'Total Hostels',
      value: stats?.totalHostels ?? 0,
      sublabel: 'Hostel buildings',
      iconColor: 'bg-slate-100 text-slate-600',
      iconPath: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
    },
    {
      label: 'Total Rooms',
      value: stats?.totalRooms ?? 0,
      sublabel: 'Available rooms',
      iconColor: 'bg-cyan-50 text-cyan-600',
      iconPath: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
    },
    {
      label: 'Pending Applications',
      value: stats?.pendingApplications ?? 0,
      sublabel: 'Awaiting review',
      iconColor: 'bg-amber-50 text-amber-600',
      iconPath: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
    },
    {
      label: 'Pending Canteen',
      value: stats?.pendingCanteen ?? 0,
      sublabel: 'Meal plan requests',
      iconColor: 'bg-orange-50 text-orange-600',
      iconPath: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    },
    {
      label: 'Pending Gym',
      value: stats?.pendingGym ?? 0,
      sublabel: 'Gym access requests',
      iconColor: 'bg-emerald-50 text-emerald-600',
      iconPath: 'M4.5 12h15m-7.5-7.5v15',
    },
  ];

  const actions = [
    { to: '/admin/hostels/create',  label: 'Create Hostel',   desc: 'Add a new hostel building & rooms', icon: '🏢' },
    { to: '/admin/managers',        label: 'Manage Managers', desc: 'View, add & remove managers',       icon: '👔' },
    { to: '/admin/managers/create', label: 'Add Manager',     desc: 'Create a new manager account',     icon: '➕' },
    { to: '/admin/students',        label: 'All Students',    desc: 'Search and view all students',     icon: '👥' },
    { to: '/admin/memberships',     label: 'Memberships',     desc: 'View all canteen & gym memberships', icon: '🎫' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">

      {/* Welcome row */}
      <div className="mb-8">
        <h2 className="page-title">Welcome back, {user?.firstName}</h2>
        <p className="page-subtitle">Here's your system overview at a glance.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
        {kpiCards.map((card) => (
          <KpiCard key={card.label} {...card} />
        ))}
      </div>

      {/* Divider */}
      <div className="border-t border-slate-200 mb-8" />

      {/* Quick Actions */}
      <div className="section-header">
        <div>
          <h2 className="page-title">Quick Actions</h2>
          <p className="page-subtitle">Common admin tasks</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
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
