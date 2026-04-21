import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import Spinner from '../../components/ui/Spinner';

export default function AdminManagers() {
  const [managers, setManagers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/managers').then(({ data }) => setManagers(data.data)).finally(() => setLoading(false));
  }, []);

  const handleRemove = async (id) => {
    if (!confirm('Are you sure you want to remove this manager?')) return;
    try {
      await api.delete(`/admin/managers/${id}`);
      setManagers(managers.filter((m) => m._id !== id));
      toast.success('Manager removed');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to remove');
    }
  };

  if (loading) return <div className="flex items-center justify-center min-h-screen"><Spinner size="lg" /></div>;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="section-header mb-6">
        <div>
          <h1 className="page-title">Managers</h1>
          <p className="page-subtitle">{managers.length} hostel managers</p>
        </div>
        <Link to="/admin/managers/create" className="btn-primary">+ Add Manager</Link>
      </div>

      {managers.length === 0 ? (
        <div className="card text-center py-12 text-slate-400">No managers yet. <Link to="/admin/managers/create" className="text-brand-600 font-semibold">Create one</Link></div>
      ) : (
        <div className="space-y-3">
          {managers.map((m) => (
            <div key={m._id} className="card flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-brand-100 flex items-center justify-center text-brand-700 font-bold">
                  {m.firstName?.[0]}{m.lastName?.[0]}
                </div>
                <div>
                  <p className="font-semibold text-slate-900">{m.firstName} {m.lastName}</p>
                  <p className="text-sm text-slate-500">{m.username} · {m.email}</p>
                  <p className="text-xs text-brand-600 font-medium mt-0.5">{m.hostel?.name} ({m.hostel?.type})</p>
                </div>
              </div>
              <button onClick={() => handleRemove(m._id)} className="btn-danger text-xs px-3 py-1.5 flex-shrink-0">Remove</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
