import { useEffect, useState } from 'react';
import api from '../../api/axios';
import Spinner from '../../components/ui/Spinner';

export default function AdminStudents() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    api.get('/admin/students').then(({ data }) => setStudents(data.data)).finally(() => setLoading(false));
  }, []);

  const filtered = students.filter((s) => {
    const q = search.toLowerCase();
    return !q || s.firstName.toLowerCase().includes(q) || s.lastName.toLowerCase().includes(q) || s.rollNo.toLowerCase().includes(q) || s.department.toLowerCase().includes(q);
  });

  if (loading) return <div className="flex items-center justify-center min-h-screen"><Spinner size="lg" /></div>;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="section-header mb-6">
        <div>
          <h1 className="page-title">All Students</h1>
          <p className="page-subtitle">{students.length} registered students</p>
        </div>
      </div>

      {/* Search */}
      <div className="mb-5">
        <input
          className="input max-w-sm"
          placeholder="Search by name, roll no, or department…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="card text-center py-12 text-slate-400">No students found</div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-100 shadow-card">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                {['Student', 'Roll No', 'Department', 'Year', 'Hostel', 'Room / Bed'].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 bg-white">
              {filtered.map((s) => (
                <tr key={s._id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-brand-100 flex items-center justify-center text-brand-700 font-bold text-xs flex-shrink-0">
                        {s.firstName?.[0]}{s.lastName?.[0]}
                      </div>
                      <span className="font-medium text-slate-900">{s.firstName} {s.lastName}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-600 font-mono text-xs">{s.rollNo?.toUpperCase()}</td>
                  <td className="px-4 py-3 text-slate-600">{s.department}</td>
                  <td className="px-4 py-3 text-slate-600">{s.yearOfStudy}</td>
                  <td className="px-4 py-3 text-slate-600">{s.hostel?.name || <span className="text-slate-300">—</span>}</td>
                  <td className="px-4 py-3 text-slate-600">
                    {s.room ? `Floor ${s.room.floor}, Room ${s.room.roomNumber} / Bed ${s.bed}` : <span className="text-slate-300">—</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
