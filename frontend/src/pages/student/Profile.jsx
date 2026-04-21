import { useEffect, useState } from 'react';
import api from '../../api/axios';
import Spinner from '../../components/ui/Spinner';

export default function StudentProfile() {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/students/profile').then(({ data }) => setStudent(data.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex items-center justify-center min-h-screen"><Spinner size="lg" /></div>;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="page-title">My Profile</h1>
        <p className="page-subtitle">Your personal details and room allocation</p>
      </div>

      <div className="space-y-5">
        {/* Avatar + name */}
        <div className="card flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
            {student?.firstName?.[0]}{student?.lastName?.[0]}
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">{student?.firstName} {student?.lastName}</h2>
            <p className="text-brand-600 font-medium text-sm">{student?.rollNo?.toUpperCase()}</p>
            <p className="text-slate-500 text-sm">{student?.department} · Batch {student?.yearOfStudy}</p>
          </div>
        </div>

        {/* Personal Info */}
        <div className="card">
          <h3 className="font-semibold text-slate-900 mb-4">Personal Information</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            {[
              ['Mobile', student?.mobileNo],
              ['Department', student?.department],
              ['Year of Study', student?.yearOfStudy],
              ['Roll No', student?.rollNo?.toUpperCase()],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-slate-400 text-xs font-medium uppercase tracking-wide mb-0.5">{label}</p>
                <p className="text-slate-800 font-semibold">{value || '—'}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Room Info */}
        <div className="card">
          <h3 className="font-semibold text-slate-900 mb-4">Room Allocation</h3>
          {student?.hostel ? (
            <div className="grid grid-cols-2 gap-4 text-sm">
              {[
                ['Hostel', student.hostel.name],
                ['Type', student.hostel.type],
                ['Floor', student.room?.floor],
                ['Room Number', student.room?.roomNumber],
                ['Bed', student.bed],
                ['Annual Fee', student.hostel?.feePerYear ? `₹${student.hostel.feePerYear.toLocaleString()}` : '—'],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-slate-400 text-xs font-medium uppercase tracking-wide mb-0.5">{label}</p>
                  <p className="text-slate-800 font-semibold">{value || '—'}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-3 p-4 bg-amber-50 rounded-xl border border-amber-100">
              <span className="text-2xl">🏠</span>
              <div>
                <p className="font-semibold text-amber-800">No room assigned yet</p>
                <p className="text-amber-600 text-sm">Apply for a hostel to get started</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
