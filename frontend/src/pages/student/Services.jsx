import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import { useAuth } from '../../contexts/AuthContext';
import Spinner from '../../components/ui/Spinner';

export default function StudentServices() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [appStatus, setAppStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/applications/my').then(({ data }) => {
      const approved = data.data.find((a) => a.status === 'approved');
      const pending = data.data.find((a) => a.status === 'pending');
      setAppStatus(approved ? 'approved' : pending ? 'pending' : 'none');
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex items-center justify-center min-h-screen"><Spinner size="lg" /></div>;

  if (user?.room) {
    return (
      <div className="max-w-xl mx-auto px-4 py-10 text-center">
        <div className="card py-12">
          <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4">✅</div>
          <h2 className="text-xl font-bold text-slate-900">Room Already Booked</h2>
          <p className="text-slate-500 mt-2">You have already been allocated a room.</p>
          <button onClick={() => navigate('/profile')} className="btn-primary mt-6">View My Profile</button>
        </div>
      </div>
    );
  }

  if (appStatus !== 'approved') {
    return (
      <div className="max-w-xl mx-auto px-4 py-10 text-center">
        <div className="card py-12">
          <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4">{appStatus === 'pending' ? '⏳' : '📋'}</div>
          <h2 className="text-xl font-bold text-slate-900">{appStatus === 'pending' ? 'Application Pending' : 'No Application Found'}</h2>
          <p className="text-slate-500 mt-2">{appStatus === 'pending' ? 'Your application is under review. Room booking will be available once approved.' : 'Please submit a hostel application first.'}</p>
          <button onClick={() => navigate('/apply')} className="btn-primary mt-6">{appStatus === 'pending' ? 'View Application' : 'Apply Now'}</button>
        </div>
      </div>
    );
  }

  const hostelTypes = [
    { type: 'attached', label: 'Attached Hostel', desc: 'With attached washroom', fee: '₹75,000 / year', icon: '🛁', color: 'border-brand-200 hover:border-brand-400 hover:bg-brand-50' },
    { type: 'non-attached', label: 'Non-Attached Hostel', desc: 'With shared washroom', fee: '₹65,000 / year', icon: '🚿', color: 'border-slate-200 hover:border-brand-300 hover:bg-slate-50' },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="page-title">Select Hostel Type</h1>
        <p className="page-subtitle">Choose your preferred accommodation type to browse available rooms</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {hostelTypes.map((ht) => (
          <button
            key={ht.type}
            onClick={() => navigate(`/select-floor?type=${ht.type}`)}
            className={`card-hover text-left border-2 transition-all duration-200 ${ht.color}`}
          >
            <div className="text-4xl mb-4">{ht.icon}</div>
            <h3 className="font-bold text-slate-900 text-lg">{ht.label}</h3>
            <p className="text-slate-500 text-sm mt-1">{ht.desc}</p>
            <p className="text-brand-600 font-bold text-lg mt-4">{ht.fee}</p>
            <span className="text-sm text-brand-600 font-medium mt-2 inline-block">Browse rooms →</span>
          </button>
        ))}
      </div>
    </div>
  );
}
