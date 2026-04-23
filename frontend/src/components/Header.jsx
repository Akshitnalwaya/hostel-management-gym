import { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

/* ── Page title map ─────────────────────────────────────────────────────── */
const PAGE_TITLES = {
  '/home':                  'Dashboard',
  '/profile':               'My Profile',
  '/apply':                 'Hostel Application',
  '/services':              'Room Booking',
  '/canteen':               'Canteen Membership',
  '/gym':                   'Gym Membership',
  '/select-floor':          'Select Floor',
  '/room':                  'Room View',
  '/manager/home':          'Dashboard',
  '/manager/applications':  'Applications',
  '/manager/allocated':     'Allocated Rooms',
  '/manager/empty':         'Empty Rooms',
  '/manager/canteen':       'Canteen Memberships',
  '/manager/gym':           'Gym Memberships',
  '/admin/home':            'Dashboard',
  '/admin/managers':        'Managers',
  '/admin/managers/create': 'Create Manager',
  '/admin/students':        'Students',
  '/admin/memberships':     'Memberships',
};

/* ── Hamburger icon ─────────────────────────────────────────────────────── */
function HamburgerIcon({ isOpen }) {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      {isOpen ? (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      ) : (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
      )}
    </svg>
  );
}

/* ── Component ──────────────────────────────────────────────────────────── */
export default function Header({ sidebarOpen, onSidebarToggle }) {
  const { user, role, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const pageTitle = PAGE_TITLES[location.pathname] ?? 'Hostel Nexus';
  const dashboardLink =
    role === 'student' ? '/home' :
    role === 'manager' ? '/manager/home' :
    '/admin/home';

  const profileLink =
    role === 'student' ? '/profile' : null;

  /* Close dropdown on outside click */
  useEffect(() => {
    function handler(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
    setDropdownOpen(false);
  };

  /* Initials avatar */
  const initials =
    `${user?.firstName?.[0] ?? ''}${user?.lastName?.[0] ?? ''}`.toUpperCase() || '?';

  /* Current date */
  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center px-4 gap-4 flex-shrink-0">

      {/* Sidebar toggle */}
      <button
        onClick={onSidebarToggle}
        className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors"
        aria-label="Toggle sidebar"
      >
        <HamburgerIcon isOpen={sidebarOpen} />
      </button>

      {/* Center — page title + date */}
      <div className="flex-1 flex flex-col justify-center min-w-0">
        <h1 className="text-sm font-semibold text-slate-800 leading-tight truncate">
          {pageTitle}
        </h1>
        <p className="text-xs text-slate-400 leading-tight hidden sm:block">{today}</p>
      </div>

      {/* Right — notification hint + profile */}
      <div className="flex items-center gap-3">

        {/* Role badge */}
        <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 capitalize">
          {role}
        </span>

        {/* Profile dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen((o) => !o)}
            className="flex items-center gap-2.5 p-1 rounded-xl hover:bg-slate-100 transition-colors"
            id="profile-menu-btn"
            aria-expanded={dropdownOpen}
            aria-haspopup="true"
          >
            {/* Avatar */}
            <div className="w-8 h-8 rounded-full bg-brand-100 border border-brand-200 flex items-center justify-center">
              <span className="text-xs font-bold text-brand-700">{initials}</span>
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-xs font-semibold text-slate-800 leading-tight">
                {user?.firstName} {user?.lastName}
              </p>
            </div>
            {/* Chevron */}
            <svg className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {/* Dropdown */}
          {dropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-52 bg-white border border-slate-200 rounded-xl shadow-card-lg overflow-hidden z-50">
              {/* User info header */}
              <div className="px-4 py-3 border-b border-slate-100 bg-slate-50">
                <p className="text-sm font-semibold text-slate-800 truncate">
                  {user?.firstName} {user?.lastName}
                </p>
                <p className="text-xs text-slate-500 truncate">{user?.email || user?.rollNo}</p>
              </div>

              {/* Menu items */}
              <div className="py-1">
                <Link
                  to={dashboardLink}
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                  id="dropdown-dashboard"
                >
                  <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7.5L7.5 3m0 0L12 7.5M7.5 3v13.5m13.5 0L16.5 21m0 0L12 16.5m4.5 4.5V7.5" />
                  </svg>
                  Dashboard
                </Link>

                {profileLink && (
                  <Link
                    to={profileLink}
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                    id="dropdown-profile"
                  >
                    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    My Profile
                  </Link>
                )}
              </div>

              <div className="border-t border-slate-100 py-1">
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                  id="dropdown-logout"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Sign out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
