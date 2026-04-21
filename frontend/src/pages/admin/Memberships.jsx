import { useEffect, useState } from 'react';
import api from '../../api/axios';
import Spinner from '../../components/ui/Spinner';

export default function AdminMemberships() {
  const [data, setData] = useState({ canteen: [], gym: [] });
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('canteen');

  useEffect(() => {
    api.get('/admin/memberships').then(({ data: res }) => setData(res.data)).finally(() => setLoading(false));
  }, []);

  const statusBadge = (s) => {
    const map = { pending: 'badge-pending', approved: 'badge-approved', rejected: 'badge-rejected', expired: 'badge-expired' };
    return <span className={map[s] || 'badge-pending'}>{s}</span>;
  };

  const items = tab === 'canteen' ? data.canteen : data.gym;

  if (loading) return <div className="flex items-center justify-center min-h-screen"><Spinner size="lg" /></div>;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-6">
        <h1 className="page-title">All Memberships</h1>
        <p className="page-subtitle">System-wide canteen and gym membership overview</p>
      </div>

      {/* Summary chips */}
      <div className="flex gap-3 mb-6">
        <div className="card py-3 px-4 flex-1 text-center border border-amber-100 bg-amber-50">
          <p className="text-2xl font-bold text-amber-700">{data.canteen.length}</p>
          <p className="text-xs text-amber-600 font-medium">Canteen Total</p>
        </div>
        <div className="card py-3 px-4 flex-1 text-center border border-emerald-100 bg-emerald-50">
          <p className="text-2xl font-bold text-emerald-700">{data.gym.length}</p>
          <p className="text-xs text-emerald-600 font-medium">Gym Total</p>
        </div>
        <div className="card py-3 px-4 flex-1 text-center border border-brand-100 bg-brand-50">
          <p className="text-2xl font-bold text-brand-700">{data.canteen.filter(m => m.status === 'pending').length + data.gym.filter(m => m.status === 'pending').length}</p>
          <p className="text-xs text-brand-600 font-medium">Pending Total</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b border-slate-200">
        {['canteen', 'gym'].map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 text-sm font-semibold capitalize transition-colors border-b-2 -mb-px ${tab === t ? 'border-brand-600 text-brand-700' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>
            {t} ({(t === 'canteen' ? data.canteen : data.gym).length})
          </button>
        ))}
      </div>

      {items.length === 0 ? (
        <div className="card text-center py-12 text-slate-400">No {tab} memberships yet</div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-100 shadow-card">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                {['Student', 'Hostel', 'Plan', tab === 'canteen' ? 'Meals' : 'Slot', 'Status', 'Date'].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 bg-white">
              {items.map((m) => (
                <tr key={m._id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-900">{m.student?.firstName} {m.student?.lastName}</p>
                    <p className="text-xs text-slate-400">{m.student?.rollNo?.toUpperCase()}</p>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{m.hostel?.name}</td>
                  <td className="px-4 py-3 text-slate-600 capitalize">{m.plan}</td>
                  <td className="px-4 py-3 text-slate-600 capitalize">{tab === 'canteen' ? m.mealType?.replace('-', ' ') : m.timeSlot}</td>
                  <td className="px-4 py-3">{statusBadge(m.status)}</td>
                  <td className="px-4 py-3 text-slate-400 text-xs">{new Date(m.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
