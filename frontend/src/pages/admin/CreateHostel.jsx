import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../../api/axios';

export default function CreateHostel() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    type: 'attached',
    floors: '',
    roomsPerFloor: '',
    bedsPerRoom: '3',
    feePerYear: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/admin/hostels', {
        ...form,
        floors: Number(form.floors),
        roomsPerFloor: Number(form.roomsPerFloor),
        bedsPerRoom: Number(form.bedsPerRoom),
        feePerYear: Number(form.feePerYear),
      });
      toast.success('Hostel created with all rooms!');
      navigate('/admin/home');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create hostel');
    } finally {
      setSubmitting(false);
    }
  };

  const totalRooms = form.floors && form.roomsPerFloor
    ? Number(form.floors) * Number(form.roomsPerFloor)
    : 0;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <button
        onClick={() => navigate('/admin/home')}
        className="flex items-center gap-2 text-slate-500 hover:text-brand-600 text-sm font-medium mb-6 transition-colors"
      >
        ← Back to dashboard
      </button>

      <div className="mb-8">
        <h1 className="page-title">Create Hostel</h1>
        <p className="page-subtitle">Set up a new hostel building. All rooms and beds will be auto-generated.</p>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Hostel Name</label>
            <input
              className="input"
              placeholder="e.g. Boys Hostel Block A"
              value={form.name}
              onChange={set('name')}
              required
            />
          </div>

          <div>
            <label className="label">Hostel Type</label>
            <select className="input" value={form.type} onChange={set('type')} required>
              <option value="attached">Attached (with attached washroom)</option>
              <option value="non-attached">Non-Attached (shared washroom)</option>
            </select>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="label">Floors</label>
              <input
                className="input"
                type="number"
                min="1"
                max="20"
                placeholder="e.g. 4"
                value={form.floors}
                onChange={set('floors')}
                required
              />
            </div>
            <div>
              <label className="label">Rooms / Floor</label>
              <input
                className="input"
                type="number"
                min="1"
                max="100"
                placeholder="e.g. 10"
                value={form.roomsPerFloor}
                onChange={set('roomsPerFloor')}
                required
              />
            </div>
            <div>
              <label className="label">Beds / Room</label>
              <select className="input" value={form.bedsPerRoom} onChange={set('bedsPerRoom')} required>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
              </select>
            </div>
          </div>

          <div>
            <label className="label">Annual Fee (₹)</label>
            <input
              className="input"
              type="number"
              min="0"
              placeholder="e.g. 75000"
              value={form.feePerYear}
              onChange={set('feePerYear')}
              required
            />
          </div>

          {totalRooms > 0 && (
            <div className="p-3 bg-blue-50 rounded-xl border border-blue-100 text-sm text-blue-700">
              This will create <strong>{totalRooms} rooms</strong> with <strong>{form.bedsPerRoom} beds</strong> each = <strong>{totalRooms * Number(form.bedsPerRoom)} total beds</strong>.
            </div>
          )}

          <button
            type="submit"
            className="btn-primary w-full py-3 mt-2"
            disabled={submitting}
          >
            {submitting ? 'Creating…' : 'Create Hostel'}
          </button>
        </form>
      </div>
    </div>
  );
}
