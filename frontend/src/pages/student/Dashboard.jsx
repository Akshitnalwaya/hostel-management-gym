import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const quickActions = [
  { to: '/apply', label: 'Apply for Hostel', desc: 'Submit or track your application', icon: '🏠', color: 'bg-brand-50 text-brand-700 border-brand-100' },
  { to: '/services', label: 'Book a Room', desc: 'Browse available rooms & beds', icon: '🛏️', color: 'bg-violet-50 text-violet-700 border-violet-100' },
  { to: '/canteen', label: 'Canteen Membership', desc: 'Subscribe to meal plans', icon: '🍽️', color: 'bg-amber-50 text-amber-700 border-amber-100' },
  { to: '/gym', label: 'Gym Membership', desc: 'Join the campus gym', icon: '💪', color: 'bg-emerald-50 text-emerald-700 border-emerald-100' },
  { to: '/profile', label: 'My Profile', desc: 'View your room & personal info', icon: '👤', color: 'bg-sky-50 text-sky-700 border-sky-100' },
];

export default function StudentDashboard() {
  const { user } = useAuth();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Welcome banner */}
      <div className="card mb-8 bg-gradient-to-br from-brand-700 to-brand-900 text-white border-0 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-white blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-gold blur-3xl" />
        </div>
        <div className="relative z-10">
          <p className="text-brand-200 text-sm font-medium mb-1">Welcome back</p>
          <h1 className="text-3xl font-bold mb-2">{user?.firstName} {user?.lastName}</h1>
          <div className="flex flex-wrap gap-3 mt-3">
            <span className="bg-white/15 backdrop-blur px-3 py-1 rounded-full text-xs font-medium">{user?.rollNo?.toUpperCase()}</span>
            <span className="bg-white/15 backdrop-blur px-3 py-1 rounded-full text-xs font-medium">{user?.department}</span>
            <span className="bg-white/15 backdrop-blur px-3 py-1 rounded-full text-xs font-medium">Batch {user?.yearOfStudy}</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="section-header">
        <div>
          <h2 className="page-title">Quick Actions</h2>
          <p className="page-subtitle">Everything you need for your hostel life</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {quickActions.map((action) => (
          <Link key={action.to} to={action.to} className="card-hover group">
            <div className={`inline-flex items-center justify-center w-11 h-11 rounded-xl border text-xl mb-4 ${action.color}`}>
              {action.icon}
            </div>
            <h3 className="font-semibold text-slate-900 group-hover:text-brand-700 transition-colors">{action.label}</h3>
            <p className="text-sm text-slate-500 mt-1">{action.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
