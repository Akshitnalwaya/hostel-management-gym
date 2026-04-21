import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const studentLinks = [
  { to: '/home', label: 'Dashboard' },
  { to: '/profile', label: 'Profile' },
  { to: '/apply', label: 'Application' },
  { to: '/services', label: 'Rooms' },
  { to: '/canteen', label: 'Canteen' },
  { to: '/gym', label: 'Gym' },
];

const managerLinks = [
  { to: '/manager/home', label: 'Dashboard' },
  { to: '/manager/applications', label: 'Applications' },
  { to: '/manager/allocated', label: 'Allocated' },
  { to: '/manager/empty', label: 'Empty Rooms' },
  { to: '/manager/canteen', label: 'Canteen' },
  { to: '/manager/gym', label: 'Gym' },
];

const adminLinks = [
  { to: '/admin/home', label: 'Dashboard' },
  { to: '/admin/managers', label: 'Managers' },
  { to: '/admin/students', label: 'Students' },
  { to: '/admin/memberships', label: 'Memberships' },
];

export default function Navbar() {
  const { user, role, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = role === 'student' ? studentLinks : role === 'manager' ? managerLinks : adminLinks;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-100 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to={role === 'student' ? '/home' : role === 'manager' ? '/manager/home' : '/admin/home'} className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <span className="font-bold text-slate-900 text-lg">Hostel <span className="text-brand-600">Nexus</span></span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ${
                  isActive(link.to)
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* User + logout */}
          <div className="hidden md:flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-semibold text-slate-800">{user?.firstName} {user?.lastName}</p>
              <p className="text-xs text-brand-600 font-medium capitalize">{role}</p>
            </div>
            <button onClick={handleLogout} className="btn-danger px-4 py-2 text-xs">
              Sign out
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden py-3 border-t border-slate-100 space-y-1">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ${
                  isActive(link.to) ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between px-3">
              <div>
                <p className="text-sm font-semibold text-slate-800">{user?.firstName} {user?.lastName}</p>
                <p className="text-xs text-brand-600 font-medium capitalize">{role}</p>
              </div>
              <button onClick={handleLogout} className="btn-danger text-xs px-3 py-1.5">Sign out</button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
