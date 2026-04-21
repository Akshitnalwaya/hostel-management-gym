import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import Spinner from '../../components/ui/Spinner';

export default function EmptyRooms() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/managers/rooms/empty').then(({ data }) => setRooms(data.data)).finally(() => setLoading(false));
  }, []);

  const handleUnlock = async (roomId) => {
    try {
      const { data } = await api.post('/managers/rooms/unlock', { roomId });
      setRooms(rooms.map((r) => (r._id === roomId ? { ...r, isUnlocked: true } : r)));
      toast.success('Room unlocked for booking');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to unlock');
    }
  };

  if (loading) return <div className="flex items-center justify-center min-h-screen"><Spinner size="lg" /></div>;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="page-title">Empty Rooms</h1>
        <p className="page-subtitle">Unlock rooms to make them available for student booking</p>
      </div>

      {rooms.length === 0 ? (
        <div className="card text-center py-12 text-slate-400">All rooms are allocated</div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {rooms.map((room) => {
            const bookedCount = room.beds.filter((b) => b.isBooked).length;
            return (
              <div key={room._id} className="card">
                <div className="flex items-center justify-between mb-3">
                  <p className="font-bold text-slate-900">Floor {room.floor} · Room {room.roomNumber}</p>
                  {room.isUnlocked
                    ? <span className="badge-approved">Unlocked</span>
                    : <span className="badge-expired">Locked</span>}
                </div>
                <div className="flex gap-2 mb-4">
                  {room.beds.map((bed) => (
                    <div key={bed.bedLabel} className={`flex-1 py-2 rounded-lg text-center text-xs font-semibold ${bed.isBooked ? 'bg-brand-100 text-brand-700' : 'bg-slate-100 text-slate-500'}`}>
                      Bed {bed.bedLabel}
                      <br />
                      <span className="text-xs font-normal">{bed.isBooked ? 'Taken' : 'Free'}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-slate-400 mb-3">{bookedCount}/{room.totalBeds} beds occupied</p>
                {!room.isUnlocked && (
                  <button onClick={() => handleUnlock(room._id)} className="btn-primary w-full text-sm py-2">Unlock Room</button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
