import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

/* ── Icons ─────────────────────────────────────────────────────────────── */
const Icon = ({ d, d2 }) => (
  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d={d} />
    {d2 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d={d2} />}
  </svg>
);

const ICONS = {
  dashboard: 'M3 7.5L7.5 3m0 0L12 7.5M7.5 3v13.5m13.5 0L16.5 21m0 0L12 16.5m4.5 4.5V7.5',
  application: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
  room: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
  canteen: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  gym: 'M4.5 12h15m-7.5-7.5v15',
  profile: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',
  managers: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z',
  students: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
  memberships: 'M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z',
  allocated: 'M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7',
  empty: 'M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z',
};

/* ── Nav Links per role ─────────────────────────────────────────────────── */
const studentLinks = [
  { to: '/home',      label: 'Dashboard',   icon: ICONS.dashboard },
  { to: '/apply',     label: 'Application', icon: ICONS.application },
  { to: '/services',  label: 'Rooms',       icon: ICONS.room },
  { to: '/canteen',   label: 'Canteen',     icon: ICONS.canteen },
  { to: '/gym',       label: 'Gym',         icon: ICONS.gym },
];

const managerLinks = [
  { to: '/manager/home',         label: 'Dashboard',      icon: ICONS.dashboard },
  { to: '/manager/applications', label: 'Applications',   icon: ICONS.application },
  { to: '/manager/allocated',    label: 'Allocated Rooms',icon: ICONS.allocated },
  { to: '/manager/empty',        label: 'Empty Rooms',    icon: ICONS.empty },
  { to: '/manager/canteen',      label: 'Canteen',        icon: ICONS.canteen },
  { to: '/manager/gym',          label: 'Gym',            icon: ICONS.gym },
];

const adminLinks = [
  { to: '/admin/home',        label: 'Dashboard',   icon: ICONS.dashboard },
  { to: '/admin/managers',    label: 'Managers',    icon: ICONS.managers },
  { to: '/admin/students',    label: 'Students',    icon: ICONS.students },
  { to: '/admin/memberships', label: 'Memberships', icon: ICONS.memberships },
];

/* ── Component ──────────────────────────────────────────────────────────── */
export default function Sidebar({ isOpen }) {
  const { role } = useAuth();
  const location = useLocation();

  const links =
    role === 'student' ? studentLinks :
    role === 'manager' ? managerLinks :
    adminLinks;

  const isActive = (path) => location.pathname === path;

  const roleLabel =
    role === 'student' ? 'Student Portal' :
    role === 'manager' ? 'Manager Portal' :
    'Admin Portal';

  return (
    <aside
      className={`fixed left-0 top-0 h-full bg-white border-r border-slate-200 flex flex-col z-40 transition-all duration-300 ease-in-out ${
        isOpen ? 'w-56' : 'w-16'
      }`}
    >
      {/* Logo */}
      <div
        className={`flex items-center h-16 border-b border-slate-200 px-4 flex-shrink-0 ${
          isOpen ? 'gap-3' : 'justify-center'
        }`}
      >
        <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center flex-shrink-0">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
            />
          </svg>
        </div>
        {isOpen && (
          <span className="font-bold text-slate-800 text-sm whitespace-nowrap leading-tight">
            Hostel <span className="text-brand-600">Nexus</span>
          </span>
        )}
      </div>

      {/* Nav links */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 flex flex-col gap-0.5">
        {links.map((link) => {
          const active = isActive(link.to);
          return (
            <Link
              key={link.to}
              to={link.to}
              title={!isOpen ? link.label : undefined}
              className={`flex items-center gap-3 px-2.5 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 group ${
                active
                  ? 'bg-brand-50 text-brand-700'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
              } ${!isOpen ? 'justify-center' : ''}`}
            >
              <span className={active ? 'text-brand-600' : 'text-slate-400 group-hover:text-slate-600'}>
                <Icon d={link.icon} />
              </span>
              {isOpen && <span className="truncate">{link.label}</span>}
              {active && isOpen && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-600" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom label */}
      <div className={`p-3 border-t border-slate-100 flex-shrink-0 ${!isOpen ? 'flex justify-center' : ''}`}>
        {isOpen ? (
          <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest px-2">
            {roleLabel}
          </p>
        ) : (
          <div className="w-2 h-2 rounded-full bg-brand-400" title={roleLabel} />
        )}
      </div>
    </aside>
  );
}
