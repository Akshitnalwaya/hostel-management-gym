import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '../../api/axios';
import Spinner from '../../components/ui/Spinner';

export default function SelectFloor() {
  const [searchParams] = useSearchParams();
  const hostelType = searchParams.get('type');
  const navigate = useNavigate();
  const [hostels, setHostels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!hostelType) { navigate('/services'); return; }
    api.get(`/hostels/type/${hostelType}`).then(({ data }) => setHostels(data.data)).finally(() => setLoading(false));
  }, [hostelType]);

  if (loading) return <div className="flex items-center justify-center min-h-screen"><Spinner size="lg" /></div>;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <button onClick={() => navigate('/services')} className="flex items-center gap-2 text-slate-500 hover:text-brand-600 text-sm font-medium mb-6 transition-colors">
        ← Back to hostel types
      </button>

      <div className="mb-8">
        <h1 className="page-title">Select Floor</h1>
        <p className="page-subtitle">Choose a hostel and floor to view available rooms</p>
      </div>

      <div className="space-y-6">
        {hostels.map((hostel) => (
          <div key={hostel._id} className="card">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="font-bold text-slate-900 text-lg">{hostel.name}</h2>
                <p className="text-slate-500 text-sm">{hostel.type} · ₹{hostel.feePerYear?.toLocaleString()}/yr</p>
              </div>
              <span className="badge-approved">{hostel.totalStudents} residents</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {Array.from({ length: hostel.floors || 4 }, (_, i) => i + 1).map((floor) => (
                <button
                  key={floor}
                  onClick={() => navigate(`/room?hostelId=${hostel._id}&floor=${floor}`)}
                  className="p-4 rounded-xl border border-slate-200 hover:border-brand-400 hover:bg-brand-50 transition-all text-center group"
                >
                  <p className="text-2xl mb-1">🏢</p>
                  <p className="font-semibold text-slate-900 group-hover:text-brand-700">Floor {floor}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{hostel.roomsPerFloor} rooms</p>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
