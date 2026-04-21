import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import Spinner from '../../components/ui/Spinner';

export default function ManagerCanteenMemberships() {
  const [memberships, setMemberships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('pending');
  const [remarkModal, setRemarkModal] = useState(null);
  const [remark, setRemark] = useState('');
  const [deciding, setDeciding] = useState(false);

  useEffect(() => {
    api.get('/canteen').then(({ data }) => setMemberships(data.data)).finally(() => setLoading(false));
  }, []);

  const handleDecide = async (id, status) => {
    setDeciding(true);
    try {
      const { data } = await api.put(`/canteen/${id}`, { status, remarks: remark });
      setMemberships(memberships.map((m) => (m._id === id ? data.data : m)));
      toast.success(`Membership ${status}`);
      setRemarkModal(null);
      setRemark('');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Action failed');
    } finally {
      setDeciding(false);
    }
  };

  const filtered = memberships.filter((m) => (tab === 'pending' ? m.status === 'pending' : m.status !== 'pending'));

  const statusBadge = (s) => {
    const map = { pending: 'badge-pending', approved: 'badge-approved', rejected: 'badge-rejected', expired: 'badge-expired' };
    return <span className={map[s] || 'badge-pending'}>{s}</span>;
  };

  if (loading) return <div className="flex items-center justify-center min-h-screen"><Spinner size="lg" /></div>;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-6">
        <h1 className="page-title">Canteen Memberships</h1>
        <p className="page-subtitle">Approve or reject student canteen membership requests</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b border-slate-200">
        {['pending', 'decided'].map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 text-sm font-semibold capitalize transition-colors border-b-2 -mb-px ${tab === t ? 'border-brand-600 text-brand-700' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>
            {t} ({memberships.filter(m => t === 'pending' ? m.status === 'pending' : m.status !== 'pending').length})
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="card text-center py-12 text-slate-400">No {tab} canteen memberships</div>
      ) : (
        <div className="space-y-4">
          {filtered.map((m) => (
            <div key={m._id} className="card">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-700 font-bold text-sm">
                      {m.student?.firstName?.[0]}{m.student?.lastName?.[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{m.student?.firstName} {m.student?.lastName}</p>
                      <p className="text-xs text-slate-500">{m.student?.rollNo?.toUpperCase()} · {m.student?.department}</p>
                    </div>
                  </div>
                  <div className="flex gap-4 text-sm mt-2">
                    <span className="text-slate-600 capitalize">Plan: <strong>{m.plan}</strong></span>
                    <span className="text-slate-600 capitalize">Meals: <strong>{m.mealType.replace('-', ' ')}</strong></span>
                  </div>
                  {m.startDate && (
                    <p className="text-xs text-slate-400 mt-1">{new Date(m.startDate).toLocaleDateString()} – {new Date(m.endDate).toLocaleDateString()}</p>
                  )}
                  {m.remarks && <p className="text-sm text-slate-500 mt-1 italic">Remark: {m.remarks}</p>}
                </div>
                <div className="flex flex-col items-end gap-3 flex-shrink-0">
                  {statusBadge(m.status)}
                  {m.status === 'pending' && (
                    <div className="flex gap-2">
                      <button onClick={() => setRemarkModal({ id: m._id, action: 'approved' })} className="btn-primary text-xs px-3 py-1.5">Approve</button>
                      <button onClick={() => setRemarkModal({ id: m._id, action: 'rejected' })} className="btn-danger text-xs px-3 py-1.5">Reject</button>
                    </div>
                  )}
                  <span className="text-xs text-slate-400">{new Date(m.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Remark Modal */}
      {remarkModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-card-lg p-6 w-full max-w-sm">
            <h3 className="font-bold text-slate-900 text-lg mb-1 capitalize">{remarkModal.action} Membership</h3>
            <p className="text-slate-500 text-sm mb-4">Add an optional remark for the student</p>
            <textarea className="input min-h-[80px] resize-none mb-4" placeholder="Optional remark…" value={remark} onChange={(e) => setRemark(e.target.value)} />
            <div className="flex gap-3">
              <button onClick={() => handleDecide(remarkModal.id, remarkModal.action)} className="btn-primary flex-1" disabled={deciding}>{deciding ? 'Processing…' : 'Confirm'}</button>
              <button onClick={() => { setRemarkModal(null); setRemark(''); }} className="btn-secondary flex-1">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
