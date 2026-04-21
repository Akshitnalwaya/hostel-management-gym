import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import Spinner from '../../components/ui/Spinner';

export default function ManagerApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('pending');

  useEffect(() => {
    api.get('/applications').then(({ data }) => setApplications(data.data)).finally(() => setLoading(false));
  }, []);

  const handleDecide = async (id, status) => {
    try {
      const { data } = await api.put(`/applications/${id}`, { status });
      setApplications(applications.map((a) => (a._id === id ? data.data : a)));
      toast.success(`Application ${status}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Action failed');
    }
  };

  const filtered = applications.filter((a) => (tab === 'pending' ? a.status === 'pending' : a.status !== 'pending'));

  const statusBadge = (s) => {
    const map = { pending: 'badge-pending', approved: 'badge-approved', rejected: 'badge-rejected' };
    return <span className={map[s]}>{s}</span>;
  };

  if (loading) return <div className="flex items-center justify-center min-h-screen"><Spinner size="lg" /></div>;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-6">
        <h1 className="page-title">Hostel Applications</h1>
        <p className="page-subtitle">Review and approve student hostel applications</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b border-slate-200">
        {['pending', 'decided'].map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 text-sm font-semibold capitalize transition-colors border-b-2 -mb-px ${tab === t ? 'border-brand-600 text-brand-700' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>
            {t} ({applications.filter(a => t === 'pending' ? a.status === 'pending' : a.status !== 'pending').length})
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="card text-center py-12 text-slate-400">No {tab} applications</div>
      ) : (
        <div className="space-y-4">
          {filtered.map((app) => (
            <div key={app._id} className="card">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center text-brand-700 font-bold text-sm">
                      {app.student?.firstName?.[0]}{app.student?.lastName?.[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{app.student?.firstName} {app.student?.lastName}</p>
                      <p className="text-xs text-slate-500">{app.student?.rollNo?.toUpperCase()} · {app.student?.department}</p>
                    </div>
                  </div>
                  <div className="ml-13 text-sm text-slate-600">
                    <p>Hostel: <span className="font-medium text-slate-800">{app.hostel?.name}</span></p>
                    {app.roomNo && <p>Preferred Room: <span className="font-medium">{app.roomNo}</span></p>}
                    {app.message && <p className="mt-1 italic text-slate-500">"{app.message}"</p>}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-3 flex-shrink-0">
                  {statusBadge(app.status)}
                  {app.status === 'pending' && (
                    <div className="flex gap-2">
                      <button onClick={() => handleDecide(app._id, 'approved')} className="btn-primary text-xs px-3 py-1.5">Approve</button>
                      <button onClick={() => handleDecide(app._id, 'rejected')} className="btn-danger text-xs px-3 py-1.5">Reject</button>
                    </div>
                  )}
                  <span className="text-xs text-slate-400">{new Date(app.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
