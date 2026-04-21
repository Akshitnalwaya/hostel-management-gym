import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import { useAuth } from '../../contexts/AuthContext';
import Spinner from '../../components/ui/Spinner';

const PLANS = [
  { value: 'monthly', label: 'Monthly', duration: '30 days', price: '₹3,000' },
  { value: 'quarterly', label: 'Quarterly', duration: '90 days', price: '₹8,500' },
  { value: 'annual', label: 'Annual', duration: '365 days', price: '₹30,000' },
];

const MEAL_TYPES = [
  { value: 'breakfast', label: 'Breakfast', time: '7:00 – 9:00 AM', icon: '🌅' },
  { value: 'lunch', label: 'Lunch', time: '12:00 – 2:00 PM', icon: '☀️' },
  { value: 'dinner', label: 'Dinner', time: '7:00 – 9:00 PM', icon: '🌙' },
  { value: 'full-day', label: 'Full Day', time: 'All 3 meals', icon: '🍽️' },
];

export default function CanteenMembership() {
  const { user } = useAuth();
  const [memberships, setMemberships] = useState([]);
  const [form, setForm] = useState({ plan: '', mealType: '' });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api.get('/canteen/my').then(({ data }) => setMemberships(data.data)).finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user?.hostel) { toast.error('You must be allocated a hostel first'); return; }
    setSubmitting(true);
    try {
      const { data } = await api.post('/canteen', form);
      setMemberships([data.data, ...memberships]);
      setForm({ plan: '', mealType: '' });
      toast.success('Canteen membership request submitted!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit');
    } finally {
      setSubmitting(false);
    }
  };

  const statusBadge = (s) => {
    const map = { pending: 'badge-pending', approved: 'badge-approved', rejected: 'badge-rejected', expired: 'badge-expired' };
    return <span className={map[s] || 'badge-pending'}>{s}</span>;
  };

  if (loading) return <div className="flex items-center justify-center min-h-screen"><Spinner size="lg" /></div>;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="page-title">Canteen Membership</h1>
        <p className="page-subtitle">Subscribe to a meal plan at the campus canteen</p>
      </div>

      {!user?.hostel && (
        <div className="card mb-6 flex items-center gap-3 bg-amber-50 border border-amber-200">
          <span className="text-2xl">⚠️</span>
          <p className="text-amber-800 font-medium text-sm">You need a hostel allocation before applying for canteen membership.</p>
        </div>
      )}

      {/* Apply Form */}
      <div className="card mb-8">
        <h2 className="font-semibold text-slate-900 mb-5">Apply for Membership</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Plan selection */}
          <div>
            <label className="label">Select Plan</label>
            <div className="grid grid-cols-3 gap-3">
              {PLANS.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => setForm({ ...form, plan: p.value })}
                  className={`p-3 rounded-xl border-2 text-center transition-all ${form.plan === p.value ? 'border-brand-500 bg-brand-50' : 'border-slate-200 hover:border-brand-300'}`}
                >
                  <p className="font-bold text-slate-900 text-sm">{p.label}</p>
                  <p className="text-xs text-slate-500">{p.duration}</p>
                  <p className="text-brand-600 font-semibold text-sm mt-1">{p.price}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Meal type selection */}
          <div>
            <label className="label">Select Meal Type</label>
            <div className="grid grid-cols-2 gap-3">
              {MEAL_TYPES.map((m) => (
                <button
                  key={m.value}
                  type="button"
                  onClick={() => setForm({ ...form, mealType: m.value })}
                  className={`p-3 rounded-xl border-2 text-left transition-all ${form.mealType === m.value ? 'border-gold bg-gold-light' : 'border-slate-200 hover:border-gold'}`}
                >
                  <p className="text-xl mb-1">{m.icon}</p>
                  <p className="font-semibold text-slate-900 text-sm">{m.label}</p>
                  <p className="text-xs text-slate-500">{m.time}</p>
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="btn-primary" disabled={submitting || !form.plan || !form.mealType}>
            {submitting ? 'Submitting…' : 'Apply for Membership'}
          </button>
        </form>
      </div>

      {/* History */}
      <div>
        <h2 className="font-semibold text-slate-900 mb-4">My Memberships</h2>
        {memberships.length === 0 ? (
          <div className="card text-center py-10 text-slate-400">No canteen memberships yet</div>
        ) : (
          <div className="space-y-3">
            {memberships.map((m) => (
              <div key={m._id} className="card">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-semibold text-slate-900 capitalize">{m.plan} Plan</p>
                      <span className="text-slate-400">·</span>
                      <p className="text-slate-600 text-sm capitalize">{m.mealType.replace('-', ' ')}</p>
                    </div>
                    {m.startDate && (
                      <p className="text-xs text-slate-400">
                        {new Date(m.startDate).toLocaleDateString()} – {new Date(m.endDate).toLocaleDateString()}
                      </p>
                    )}
                    {m.remarks && <p className="text-sm text-slate-500 mt-1 italic">Remark: {m.remarks}</p>}
                  </div>
                  <div className="flex flex-col items-end gap-2 flex-shrink-0">
                    {statusBadge(m.status)}
                    <span className="text-xs text-slate-400">{new Date(m.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
