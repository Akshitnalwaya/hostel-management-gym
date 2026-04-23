import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import { useAuth } from '../../contexts/AuthContext';
import Spinner from '../../components/ui/Spinner';

export default function RoomView() {
  const [searchParams] = useSearchParams();
  const hostelId = searchParams.get('hostelId');
  const floor = searchParams.get('floor');
  const navigate = useNavigate();
  const { updateUser } = useAuth();
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // { roomId, bedLabel }
  const [parentEmail, setParentEmail] = useState('');
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    if (!hostelId || !floor) { navigate('/services'); return; }
    api.get(`/hostels/${hostelId}/floors/${floor}/rooms`).then(({ data }) => setRooms(data.data)).finally(() => setLoading(false));
  }, [hostelId, floor]);

  const handleBook = async () => {
    setBooking(true);
    try {
      const { data } = await api.post(`/rooms/${modal.roomId}/book`, { bedLabel: modal.bedLabel, parentEmail });
      // Refresh full profile so context has populated hostel/room objects
      const profileRes = await api.get('/students/profile');
      const s = profileRes.data.data;
      updateUser({ hostel: s.hostel, room: s.room, bed: s.bed });
      toast.success(`Bed ${data.data.bed} in Room ${data.data.roomNumber} booked!`);
      setModal(null);
      navigate('/profile');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    } finally {
      setBooking(false);
    }
  };

  if (loading) return <div className="flex items-center justify-center min-h-screen"><Spinner size="lg" /></div>;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-500 hover:text-brand-600 text-sm font-medium mb-6 transition-colors">
        ← Back
      </button>

      <div className="mb-8">
        <h1 className="page-title">Floor {floor} — Available Rooms</h1>
        <p className="page-subtitle">Click on an available bed to book it</p>
      </div>

      {rooms.length === 0 ? (
        <div className="card text-center py-12 text-slate-400">No unlocked rooms on this floor yet</div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {rooms.map((room) => (
            <div key={room._id} className={`card ${room.isFull ? 'opacity-60' : ''}`}>
              <div className="flex items-center justify-between mb-4">
                <p className="font-bold text-slate-900">Room {room.roomNumber}</p>
                {room.isFull ? <span className="badge-rejected">Full</span> : <span className="badge-approved">Available</span>}
              </div>
              <div className="grid grid-cols-3 gap-2">
                {room.beds.map((bed) => (
                  <button
                    key={bed.bedLabel}
                    disabled={bed.isBooked}
                    onClick={() => !bed.isBooked && setModal({ roomId: room._id, bedLabel: bed.bedLabel, roomNumber: room.roomNumber })}
                    className={`p-3 rounded-xl border-2 text-center transition-all ${
                      bed.isBooked
                        ? 'bg-slate-100 border-slate-200 cursor-not-allowed'
                        : 'border-brand-200 hover:border-brand-500 hover:bg-brand-50 cursor-pointer'
                    }`}
                  >
                    <p className="text-xl">{bed.isBooked ? '🔴' : '🟢'}</p>
                    <p className="text-xs font-semibold text-slate-700 mt-1">Bed {bed.bedLabel}</p>
                    {bed.isBooked && <p className="text-xs text-slate-400 truncate">{bed.student?.firstName}</p>}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Booking Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-card-lg p-6 w-full max-w-sm">
            <h3 className="font-bold text-slate-900 text-lg mb-1">Confirm Booking</h3>
            <p className="text-slate-500 text-sm mb-5">Room {modal.roomNumber}, Bed {modal.bedLabel}</p>
            <div className="mb-5">
              <label className="label">Parent's Email <span className="text-slate-400 font-normal">(optional, for confirmation)</span></label>
              <input className="input" type="email" placeholder="parent@example.com" value={parentEmail} onChange={(e) => setParentEmail(e.target.value)} />
            </div>
            <div className="flex gap-3">
              <button onClick={handleBook} className="btn-primary flex-1" disabled={booking}>{booking ? 'Booking…' : 'Confirm'}</button>
              <button onClick={() => setModal(null)} className="btn-secondary flex-1">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
