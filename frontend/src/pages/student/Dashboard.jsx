 import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const quickActions = [
  {
    to:    '/apply',
    label: 'Apply for Hostel',
    desc:  'Submit or track your application',
    icon:  '🏠',
    iconColor: 'bg-blue-50 text-blue-600',
    iconPath:  'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
  },
  {
    to:    '/services',
    label: 'Book a Room',
    desc:  'Browse available rooms & beds',
    icon:  '🛏️',
    iconColor: 'bg-violet-50 text-violet-600',
    iconPath:  'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
  },
  {
    to:    '/canteen',
    label: 'Canteen Membership',
    desc:  'Subscribe to meal plans',
    icon:  '🍽️',
    iconColor: 'bg-amber-50 text-amber-600',
    iconPath:  'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  {
    to:    '/gym',
    label: 'Gym Membership',
    desc:  'Join the campus gym',
    icon:  '💪',
    iconColor: 'bg-emerald-50 text-emerald-600',
    iconPath:  'M4.5 12h15m-7.5-7.5v15',
  },
  {
    to:    '/profile',
    label: 'My Profile',
    desc:  'View your room & personal info',
    icon:  '👤',
    iconColor: 'bg-slate-100 text-slate-600',
    iconPath:  'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',
  },
];

/* KPI Card for student info summary */
const InfoCard = ({ label, value, iconColor, iconPath }) => (
  <div className="kpi-card flex items-center gap-4">
    <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${iconColor}`}>
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d={iconPath} />
      </svg>
    </div>
    <div className="min-w-0">
      <p className="text-xs text-slate-400 font-medium truncate">{label}</p>
      <p className="text-sm font-semibold text-slate-800 truncate">{value || '—'}</p>
    </div>
  </div>
);

export default function StudentDashboard() {
  const { user } = useAuth();

  const infoCards = [
    {
      label:     'Roll Number',
      value:     user?.rollNo?.toUpperCase(),
      iconColor: 'bg-blue-50 text-blue-600',
      iconPath:  'M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2',
    },
    {
      label:     'Department',
      value:     user?.department,
      iconColor: 'bg-violet-50 text-violet-600',
      iconPath:  'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
    },
    {
      label:     'Year of Study',
      value:     user?.yearOfStudy ? `Batch ${user.yearOfStudy}` : null,
      iconColor: 'bg-amber-50 text-amber-600',
      iconPath:  'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
    },
    {
      label:     'Mobile',
      value:     user?.mobileNo,
      iconColor: 'bg-slate-100 text-slate-600',
      iconPath:  'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">

      {/* Welcome */}
      <div className="mb-8">
        <h2 className="page-title">Welcome back, {user?.firstName} 👋</h2>
        <p className="page-subtitle">Manage your hostel services from one place.</p>
      </div>

      {/* Student Info KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {infoCards.map((c) => (
          <InfoCard key={c.label} {...c} />
        ))}
      </div>

      {/* Divider */}
      <div className="border-t border-slate-200 mb-8" />

      {/* Quick Actions */}
      <div className="section-header">
        <div>
          <h2 className="page-title">Quick Actions</h2>
          <p className="page-subtitle">Everything you need for your hostel life</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {quickActions.map((action) => (
          <Link key={action.to} to={action.to} className="card-hover group flex items-start gap-4">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${action.iconColor}`}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d={action.iconPath} />
              </svg>
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-slate-800 group-hover:text-brand-700 transition-colors text-sm">
                {action.label}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">{action.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
