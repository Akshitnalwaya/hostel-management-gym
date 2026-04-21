import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import Spinner from '../../components/ui/Spinner';

export default function CreateManager() {
  const navigate = useNavigate();
  const [hostels, setHostels] = useState([]);
  const [form, setForm] = useState({ username: '', firstName: '', lastName: '', mobileNo: '', email: '', password: '', hostel: '' });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api.get('/admin/hostels').then(({ data }) => setHostels(data.data)).finally(() => setLoading(false));
  }, []);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/admin/managers', form);
      toast.success('Manager created successfully!');
      navigate('/admin/managers');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create manager');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="flex items-center justify-center min-h-screen"><Spinner size="lg" /></div>;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <button onClick={() => navigate('/admin/managers')} className="flex items-center gap-2 text-slate-500 hover:text-brand-600 text-sm font-medium mb-6 transition-colors">
        ← Back to managers
      </button>

      <div className="mb-8">
        <h1 className="page-title">Create Manager</h1>
        <p className="page-subtitle">Add a new hostel manager account</p>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">First Name</label>
              <input className="input" placeholder="Rahul" value={form.firstName} onChange={set('firstName')} required />
            </div>
            <div>
              <label className="label">Last Name</label>
              <input className="input" placeholder="Verma" value={form.lastName} onChange={set('lastName')} required />
            </div>
          </div>

          <div>
            <label className="label">Username</label>
            <input className="input" placeholder="manager_b1" value={form.username} onChange={set('username')} required />
          </div>

          <div>
            <label className="label">Email</label>
            <input className="input" type="email" placeholder="rahul@example.com" value={form.email} onChange={set('email')} required />
          </div>

          <div>
            <label className="label">Mobile Number</label>
            <input className="input" placeholder="9876543210" value={form.mobileNo} onChange={set('mobileNo')} required maxLength={10} />
          </div>

          <div>
            <label className="label">Password</label>
            <input className="input" type="password" placeholder="Min 6 characters" value={form.password} onChange={set('password')} required minLength={6} />
          </div>

          <div>
            <label className="label">Assign Hostel</label>
            <select className="input" value={form.hostel} onChange={set('hostel')} required>
              <option value="">Select a hostel</option>
              {hostels.map((h) => (
                <option key={h._id} value={h._id}>{h.name} ({h.type})</option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn-primary w-full py-3 mt-2" disabled={submitting}>
            {submitting ? 'Creating…' : 'Create Manager'}
          </button>
        </form>
      </div>
    </div>
  );
}
