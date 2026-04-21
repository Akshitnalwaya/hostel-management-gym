import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import { useAuth } from '../../contexts/AuthContext';

export default function StudentLogin() {
  const [form, setForm] = useState({ rollNo: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/auth/student/login', form);
      login(data.token, data.user, data.role);
      toast.success(`Welcome back, ${data.user.firstName}!`);
      navigate('/home');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-brand-800 via-brand-700 to-brand-600 flex-col justify-between p-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-20 right-10 w-48 h-48 rounded-full bg-gold blur-3xl" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <span className="text-white font-bold text-xl">Hostel Nexus</span>
          </div>
          <h1 className="text-4xl font-bold text-white leading-tight mb-4">Your campus home,<br />managed smarter.</h1>
          <p className="text-brand-200 text-lg leading-relaxed">Apply for rooms, track your canteen and gym memberships, and manage your campus life — all in one place.</p>
        </div>
        <div className="relative z-10 grid grid-cols-3 gap-4">
          {[['Room Booking', 'Reserve your ideal space'], ['Canteen Plans', 'Flexible meal memberships'], ['Gym Access', 'Stay fit on campus']].map(([title, desc]) => (
            <div key={title} className="bg-white/10 backdrop-blur rounded-2xl p-4">
              <p className="text-white font-semibold text-sm">{title}</p>
              <p className="text-brand-200 text-xs mt-1">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-8 bg-surface">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
            </div>
            <span className="font-bold text-slate-900">Hostel <span className="text-brand-600">Nexus</span></span>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900">Student Sign In</h2>
            <p className="text-slate-500 mt-2">Enter your roll number to access your portal</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="label">Roll Number</label>
              <input className="input uppercase" placeholder="02FE22BCS001" value={form.rollNo} onChange={(e) => setForm({ ...form, rollNo: e.target.value })} required />
            </div>
            <div>
              <label className="label">Password</label>
              <input className="input" type="password" placeholder="••••••••" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
            </div>
            <button type="submit" className="btn-primary w-full py-3" disabled={loading}>
              {loading ? 'Signing in…' : 'Sign In'}
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-6">
            No account?{' '}
            <Link to="/signup" className="text-brand-600 font-semibold hover:text-brand-700">Create one</Link>
          </p>
          <p className="text-center text-sm text-slate-500 mt-2">
            Staff / Admin?{' '}
            <Link to="/manager-login" className="text-brand-600 font-semibold hover:text-brand-700">Sign in here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
