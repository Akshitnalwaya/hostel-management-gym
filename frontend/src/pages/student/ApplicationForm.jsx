import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import Spinner from '../../components/ui/Spinner';

export default function ApplicationForm() {
  const [hostels, setHostels] = useState([]);
  const [applications, setApplications] = useState([]);
  const [form, setForm] = useState({ hostel: '', roomNo: '', message: '' });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    Promise.all([api.get('/hostels'), api.get('/applications/my')])
      .then(([h, a]) => { setHostels(h.data.data); setApplications(a.data.data); })
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const { data } = await api.post('/applications', form);
      setApplications([data.data, ...applications]);
      setForm({ hostel: '', roomNo: '', message: '' });
      toast.success('Application submitted!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit');
    } finally {
      setSubmitting(false);
    }
  };

  const statusBadge = (s) => {
    const map = { pending: 'badge-pending', approved: 'badge-approved', rejected: 'badge-rejected' };
    return <span className={map[s] || 'badge-pending'}>{s}</span>;
  };

  if (loading) return <div className="flex items-center justify-center min-h-screen"><Spinner size="lg" /></div>;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="page-title">Hostel Application</h1>
        <p className="page-subtitle">Apply for a hostel room. A manager will review your request.</p>
      </div>

      {/* Form */}
      <div className="card mb-8">
        <h2 className="font-semibold text-slate-900 mb-5">New Application</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Select Hostel</label>
            <select className="input" value={form.hostel} onChange={(e) => setForm({ ...form, hostel: e.target.value })} required>
              <option value="">Choose a hostel</option>
              {hostels.map((h) => (
                <option key={h._id} value={h._id}>{h.name} ({h.type}) — ₹{h.feePerYear?.toLocaleString()}/yr</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Preferred Room No. <span className="text-slate-400 font-normal">(optional)</span></label>
            <input className="input" type="number" placeholder="e.g. 12" value={form.roomNo} onChange={(e) => setForm({ ...form, roomNo: e.target.value })} />
          </div>
          <div>
            <label className="label">Message <span className="text-slate-400 font-normal">(optional)</span></label>
            <textarea className="input min-h-[90px] resize-none" placeholder="Any special requirements or notes for the manager…" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
          </div>
          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? 'Submitting…' : 'Submit Application'}
          </button>
        </form>
      </div>

      {/* History */}
      <div>
        <h2 className="font-semibold text-slate-900 mb-4">My Applications</h2>
        {applications.length === 0 ? (
          <div className="card text-center py-10 text-slate-400">No applications yet</div>
        ) : (
          <div className="space-y-3">
            {applications.map((app) => (
              <div key={app._id} className="card flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold text-slate-900">{app.hostel?.name}</p>
                  <p className="text-sm text-slate-500 mt-0.5">{app.hostel?.type} · ₹{app.hostel?.feePerYear?.toLocaleString()}/yr</p>
                  {app.message && <p className="text-sm text-slate-600 mt-2 italic">"{app.message}"</p>}
                </div>
                <div className="flex flex-col items-end gap-2 flex-shrink-0">
                  {statusBadge(app.status)}
                  <span className="text-xs text-slate-400">{new Date(app.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
