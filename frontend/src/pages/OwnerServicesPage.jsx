import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import {
  Crown,
  Sparkles,
  Utensils,
  UserCheck,
  Sparkle,
  Waves,
  Car,
  Shield,
  PlusCircle,
  CheckCircle2,
  TrendingUp,
  DollarSign,
  Calendar,
  Users,
} from 'lucide-react';

const ownerServicesCatalog = [
  {
    id: 'chef',
    title: 'On-Demand Private Chef',
    desc: 'Michelin-experienced chef for private gourmet breakfast, dinner, or wine pairing events.',
    icon: Utensils,
    price: '$350 / meal',
    badge: 'Popular',
  },
  {
    id: 'butler',
    title: 'Luxury Butler & Concierge',
    desc: '24/7 personal butler for luggage unpacking, drink service, and VIP reservations.',
    icon: UserCheck,
    price: '$280 / day',
    badge: 'VIP',
  },
  {
    id: 'housekeeping',
    title: 'Housekeeping & Turn-Down',
    desc: 'Professional deep cleaning, eco-linen refresh, and luxury hotel-grade presentation.',
    icon: Sparkle,
    price: '$150 / service',
    badge: 'Essential',
  },
  {
    id: 'pool',
    title: 'Pool & Heated Spa Care',
    desc: 'Daily water quality balance, infinity pool cleaning, and temperature calibration.',
    icon: Waves,
    price: '$90 / visit',
    badge: 'Maintenance',
  },
  {
    id: 'chauffeur',
    title: 'Airport & Yacht Chauffeur',
    desc: 'Luxury SUV or limousine transfer with private chauffeur for mansion guests.',
    icon: Car,
    price: '$200 / trip',
    badge: 'Transport',
  },
  {
    id: 'security',
    title: 'Private Security Detail',
    desc: 'Licensed executive protection guards and 24/7 perimeter estate monitoring.',
    icon: Shield,
    price: '$450 / shift',
    badge: 'Security',
  },
];

export default function OwnerServicesPage({ onOpenAuth }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [analytics, setAnalytics] = useState({
    totalRevenue: 12450,
    totalBookings: 8,
    activeMansions: 3,
    totalGuests: 24,
    occupancyRate: 88,
    avgNightlyRate: 650,
  });

  const [serviceRequests, setServiceRequests] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [requestDate, setRequestDate] = useState(new Date().toISOString().split('T')[0]);
  const [requestNotes, setRequestNotes] = useState('');
  const [dispatchMsg, setDispatchMsg] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      fetchAnalytics();
      fetchServiceHistory();
    }
  }, [user]);

  const fetchAnalytics = async () => {
    try {
      const res = await axios.get('/api/owner-services/analytics');
      if (res.data) {
        setAnalytics((prev) => ({
          ...prev,
          ...res.data,
          totalRevenue: res.data.totalRevenue > 0 ? res.data.totalRevenue : 12450,
        }));
      }
    } catch (err) {
      console.error('Failed to load owner analytics');
    }
  };

  const fetchServiceHistory = async () => {
    try {
      const res = await axios.get('/api/owner-services/my-requests');
      setServiceRequests(res.data);
    } catch (err) {
      console.error('Failed to load service requests');
    }
  };

  const handleDispatchService = async (e) => {
    e.preventDefault();
    if (!selectedService) return;

    setLoading(true);
    try {
      const res = await axios.post('/api/owner-services/request', {
        serviceType: selectedService.title,
        date: requestDate,
        notes: requestNotes,
      });

      setDispatchMsg(res.data.message);
      setSelectedService(null);
      setRequestNotes('');
      fetchServiceHistory();
      setTimeout(() => setDispatchMsg(''), 4000);
    } catch (err) {
      alert('Failed to dispatch service.');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="container" style={{ padding: '80px 0', textAlign: 'center' }}>
        <Crown size={48} color="#F59E0B" style={{ marginBottom: 16 }} />
        <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 12 }}>Mansion Owner Portal</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>
          Log in with your host account to access mansion analytics and owner services dispatch.
        </p>
        <button className="btn-gold" onClick={() => onOpenAuth('login')}>
          Log In as Mansion Owner
        </button>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '40px 24px 80px 24px' }}>
      {/* Portal Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--gold-accent)', fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>
            <Crown size={18} /> Exclusive Mansion Owner Hub
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 800 }}>Mansion Owner Services & Operations</h1>
        </div>
        <button className="btn-gold" onClick={() => navigate('/create-listing')}>
          <PlusCircle size={18} /> List New Luxury Estate
        </button>
      </div>

      {dispatchMsg && <div className="alert-success">{dispatchMsg}</div>}

      {/* Analytics Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 40 }}>
        <div style={{ padding: 20, border: '1px solid var(--border-color)', borderRadius: 14, background: 'var(--bg-card)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: 13, fontWeight: 600 }}>
            MONTHLY REVENUE <DollarSign size={18} color="var(--gold-accent)" />
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, color: '#4ADE80', marginTop: 8 }}>
            ${analytics.totalRevenue}
          </div>
        </div>

        <div style={{ padding: 20, border: '1px solid var(--border-color)', borderRadius: 14, background: 'var(--bg-card)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: 13, fontWeight: 600 }}>
            OCCUPANCY RATE <TrendingUp size={18} color="var(--primary)" />
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, marginTop: 8 }}>
            {analytics.occupancyRate}%
          </div>
        </div>

        <div style={{ padding: 20, border: '1px solid var(--border-color)', borderRadius: 14, background: 'var(--bg-card)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: 13, fontWeight: 600 }}>
            AVG DAILY RATE (ADR) <Crown size={18} color="var(--gold-accent)" />
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, marginTop: 8 }}>
            ${analytics.avgNightlyRate || 650}/night
          </div>
        </div>

        <div style={{ padding: 20, border: '1px solid var(--border-color)', borderRadius: 14, background: 'var(--bg-card)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: 13, fontWeight: 600 }}>
            TOTAL GUESTS HOSTED <Users size={18} color="#60A5FA" />
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, marginTop: 8 }}>
            {analytics.totalGuests} Guests
          </div>
        </div>
      </div>

      {/* Services Dispatch Catalog */}
      <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
        <Sparkles color="var(--gold-accent)" size={22} /> On-Demand Mansion Services
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20, marginBottom: 48 }}>
        {ownerServicesCatalog.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.id} className="owner-service-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <div style={{ width: 44, height: 44, borderRadius: 10, background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={22} color="var(--primary)" />
                </div>
                <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', background: 'rgba(245,158,11,0.15)', color: 'var(--gold-accent)', padding: '3px 8px', borderRadius: 6 }}>
                  {item.badge}
                </span>
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>{item.title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.5, marginBottom: 16 }}>{item.desc}</p>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '1px solid var(--border-color)' }}>
                <span style={{ fontWeight: 700, fontSize: 15 }}>{item.price}</span>
                <button className="btn-outline" style={{ fontSize: 13, padding: '6px 12px' }} onClick={() => setSelectedService(item)}>
                  Dispatch Service
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Dispatch Service Modal / Form */}
      {selectedService && (
        <div className="modal-backdrop" onClick={() => setSelectedService(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Dispatch {selectedService.title}</div>
              <button className="modal-close" onClick={() => setSelectedService(null)}>✕</button>
            </div>
            <form className="modal-body" onSubmit={handleDispatchService}>
              <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 16 }}>
                Request {selectedService.title} for your mansion estate. Our luxury concierge team will confirm arrival details.
              </p>
              <div className="form-group">
                <label className="form-label">Service Date</label>
                <input
                  type="date"
                  required
                  className="form-input"
                  value={requestDate}
                  onChange={(e) => setRequestDate(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Notes / Custom Instructions for Staff</label>
                <textarea
                  className="form-input"
                  style={{ height: 80 }}
                  placeholder="e.g. Dietary preferences, specific pool temperature, arrival flight details..."
                  value={requestNotes}
                  onChange={(e) => setRequestNotes(e.target.value)}
                />
              </div>
              <button type="submit" className="btn-gold" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
                {loading ? 'Dispatching...' : `Confirm & Dispatch (${selectedService.price})`}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Active Service Requests History */}
      <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>Recent Owner Service Dispatches</h2>
      {serviceRequests.length === 0 ? (
        <div style={{ padding: 24, border: '1px dashed var(--border-color)', borderRadius: 12, textAlign: 'center', color: 'var(--text-muted)' }}>
          No active dispatches. Select an on-demand mansion service above to request staff or maintenance.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {serviceRequests.map((req) => (
            <div key={req.id} style={{ padding: 16, border: '1px solid var(--border-color)', borderRadius: 12, background: 'var(--bg-card)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 16, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <CheckCircle2 size={18} color="#4ADE80" /> {req.serviceType}
                </div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>
                  Scheduled Date: {req.date} • Reference ID: {req.id}
                </div>
                {req.notes && <div style={{ fontSize: 13, marginTop: 4, italic: 'true' }}>"{req.notes}"</div>}
              </div>
              <span style={{ fontSize: 12, fontWeight: 700, background: 'rgba(74, 222, 128, 0.15)', color: '#4ADE80', padding: '4px 10px', borderRadius: 8 }}>
                {req.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
