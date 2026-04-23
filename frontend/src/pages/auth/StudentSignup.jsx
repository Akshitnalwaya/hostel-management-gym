import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import { useAuth } from '../../contexts/AuthContext';

const DEPARTMENTS = ['CSE', 'IT', 'ECE', 'EEE', 'ME', 'CE', 'CHE', 'AE', 'BT'];
const YEARS = ['2021', '2022', '2023', '2024', '2025', '2026'];

export default function StudentSignup() {
  const [form, setForm] = useState({ rollNo: '', firstName: '', lastName: '', mobileNo: '', department: '', yearOfStudy: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/auth/student/register', form);
      login(data.token, data.user, data.role);
      toast.success('Account created! Welcome to Hostel Nexus.');
      navigate('/home');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-5/12 bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 flex-col justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-0 w-64 h-64 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-1/4 right-0 w-48 h-48 rounded-full bg-gold blur-3xl" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
            </div>
            <span className="text-white font-bold text-xl">Hostel Nexus</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-4">Join the community</h1>
          <p className="text-brand-200 leading-relaxed">Create your account to apply for a hostel room, manage your canteen and gym memberships, and more.</p>
          <div className="mt-8 space-y-3">
            {['Book rooms digitally', 'Flexible canteen plans', 'Gym membership management', 'Real-time status tracking'].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-gold/80 flex items-center justify-center flex-shrink-0">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                </div>
                <span className="text-brand-100 text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-8 bg-surface overflow-y-auto">
        <div className="w-full max-w-lg">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900">Create Account</h2>
            <p className="text-slate-500 mt-2">Fill in your details to register as a student</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">Roll Number</label>
              <input className="input" placeholder="22etccs012" value={form.rollNo} onChange={set('rollNo')} required />
              <p className="text-xs text-slate-400 mt-1">Format: YYetcBRANCH### — e.g. 22etccs012, 23etcit045, 24etcec089</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">First Name</label>
                <input className="input" placeholder="Arjun" value={form.firstName} onChange={set('firstName')} required />
              </div>
              <div>
                <label className="label">Last Name</label>
                <input className="input" placeholder="Sharma" value={form.lastName} onChange={set('lastName')} required />
              </div>
            </div>

            <div>
              <label className="label">Mobile Number</label>
              <input className="input" placeholder="9876543210" value={form.mobileNo} onChange={set('mobileNo')} required maxLength={10} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Department</label>
                <select className="input" value={form.department} onChange={set('department')} required>
                  <option value="">Select dept.</option>
                  {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Year of Study</label>
                <select className="input" value={form.yearOfStudy} onChange={set('yearOfStudy')} required>
                  <option value="">Select year</option>
                  {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="label">Password</label>
              <input className="input" type="password" placeholder="Min 6 chars with letters & numbers" value={form.password} onChange={set('password')} required />
            </div>

            <button type="submit" className="btn-primary w-full py-3 mt-2" disabled={loading}>
              {loading ? 'Creating account…' : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-6">
            Already have an account?{' '}
            <Link to="/" className="text-brand-600 font-semibold hover:text-brand-700">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
