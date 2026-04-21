import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import Spinner from '../../components/ui/Spinner';

export default function AllocatedRooms() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/managers/rooms/allocated').then(({ data }) => setRooms(data.data)).finally(() => setLoading(false));
  }, []);

  const handleVacate = async (roomId, bedLabel, studentId) => {
    try {
      await api.post(`/rooms/${roomId}/vacate`, { bedLabel, studentId });
      setRooms(rooms.map((r) => r._id === roomId
        ? { ...r, beds: r.beds.map((b) => b.bedLabel === bedLabel ? { ...b, isBooked: false, student: null } : b), isFull: false }
        : r));
      toast.success('Bed vacated');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to vacate');
    }
  };

  if (loading) return <div className="flex items-center justify-center min-h-screen"><Spinner size="lg" /></div>;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="page-title">Allocated Rooms</h1>
        <p className="page-subtitle">View all occupied beds and manage vacations</p>
      </div>

      {rooms.length === 0 ? (
        <div className="card text-center py-12 text-slate-400">No allocated rooms</div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {rooms.map((room) => (
            <div key={room._id} className="card">
              <div className="flex items-center justify-between mb-4">
                <p className="font-bold text-slate-900">Floor {room.floor} · Room {room.roomNumber}</p>
                {room.isFull && <span className="badge-rejected">Full</span>}
              </div>
              <div className="space-y-2">
                {room.beds.filter((b) => b.isBooked).map((bed) => (
                  <div key={bed.bedLabel} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                    <div>
                      <p className="font-semibold text-slate-900 text-sm">Bed {bed.bedLabel} — {bed.student?.firstName} {bed.student?.lastName}</p>
                      <p className="text-xs text-slate-500">{bed.student?.rollNo?.toUpperCase()} · {bed.student?.department}</p>
                    </div>
                    <button onClick={() => handleVacate(room._id, bed.bedLabel, bed.student?._id)} className="btn-danger text-xs px-3 py-1.5">Vacate</button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
