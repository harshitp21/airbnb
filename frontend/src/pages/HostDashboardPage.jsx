import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Home, PlusCircle, Trash2, Calendar, Users, DollarSign, Eye } from 'lucide-react';
import { format } from 'date-fns';

export default function HostDashboardPage({ onOpenAuth }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [listings, setListings] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('properties');

  useEffect(() => {
    if (user) {
      fetchHostData();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchHostData = async () => {
    setLoading(true);
    try {
      const [listingsRes, resRes] = await Promise.all([
        axios.get('/api/listings/host/my-listings'),
        axios.get('/api/bookings/host-reservations'),
      ]);
      setListings(listingsRes.data);
      setReservations(resRes.data);
    } catch (err) {
      console.error('Error loading host data');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteListing = async (id) => {
    if (!window.confirm('Are you sure you want to delete this property listing?')) return;
    try {
      await axios.delete(`/api/listings/${id}`);
      fetchHostData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete property');
    }
  };

  if (!user) {
    return (
      <div className="container" style={{ padding: '80px 0', textAlign: 'center' }}>
        <Home size={48} color="#FF385C" style={{ marginBottom: 16 }} />
        <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>Host Dashboard</h2>
        <p style={{ color: '#717171', marginBottom: 24 }}>Log in to view your property performance and guest reservations.</p>
        <button className="btn-primary" onClick={() => onOpenAuth('login')}>Log In Now</button>
      </div>
    );
  }

  const totalEarnings = reservations
    .filter((r) => r.status === 'Confirmed')
    .reduce((sum, r) => sum + r.totalPrice, 0);

  return (
    <div className="container" style={{ padding: '40px 24px 80px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 800 }}>Host Dashboard</h1>
          <p style={{ color: '#717171' }}>Welcome back, {user.name}!</p>
        </div>
        <Link to="/create-listing" className="btn-primary">
          <PlusCircle size={18} /> Add New Listing
        </Link>
      </div>

      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 32 }}>
        <div style={{ padding: 20, border: '1px solid #EBEBEB', borderRadius: 12, backgroundColor: '#F7F7F7' }}>
          <div style={{ fontSize: 13, color: '#717171', fontWeight: 600, textTransform: 'uppercase' }}>Active Listings</div>
          <div style={{ fontSize: 28, fontWeight: 800, marginTop: 4 }}>{listings.length}</div>
        </div>
        <div style={{ padding: 20, border: '1px solid #EBEBEB', borderRadius: 12, backgroundColor: '#F7F7F7' }}>
          <div style={{ fontSize: 13, color: '#717171', fontWeight: 600, textTransform: 'uppercase' }}>Total Reservations</div>
          <div style={{ fontSize: 28, fontWeight: 800, marginTop: 4 }}>{reservations.length}</div>
        </div>
        <div style={{ padding: 20, border: '1px solid #EBEBEB', borderRadius: 12, backgroundColor: '#F7F7F7' }}>
          <div style={{ fontSize: 13, color: '#717171', fontWeight: 600, textTransform: 'uppercase' }}>Total Revenue</div>
          <div style={{ fontSize: 28, fontWeight: 800, marginTop: 4, color: '#22543D' }}>${totalEarnings}</div>
        </div>
      </div>

      {/* Dashboard Tabs */}
      <div style={{ display: 'flex', gap: 16, borderBottom: '1px solid #EBEBEB', marginBottom: 24 }}>
        <button
          style={{
            padding: '10px 16px',
            fontWeight: activeTab === 'properties' ? 700 : 500,
            borderBottom: activeTab === 'properties' ? '2px solid #FF385C' : 'none',
            color: activeTab === 'properties' ? '#FF385C' : '#717171',
          }}
          onClick={() => setActiveTab('properties')}
        >
          My Properties ({listings.length})
        </button>
        <button
          style={{
            padding: '10px 16px',
            fontWeight: activeTab === 'reservations' ? 700 : 500,
            borderBottom: activeTab === 'reservations' ? '2px solid #FF385C' : 'none',
            color: activeTab === 'reservations' ? '#FF385C' : '#717171',
          }}
          onClick={() => setActiveTab('reservations')}
        >
          Guest Reservations ({reservations.length})
        </button>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '60px 0' }}>Loading host data...</div>
      ) : activeTab === 'properties' ? (
        listings.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0' }}>
            <h3>No properties listed yet</h3>
            <p style={{ color: '#717171', marginBottom: 16 }}>Click "Add New Listing" to publish your first property.</p>
            <Link to="/create-listing" className="btn-primary">Create Listing</Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
            {listings.map((item) => (
              <div key={item._id} style={{ border: '1px solid #EBEBEB', borderRadius: 12, overflow: 'hidden' }}>
                <img
                  src={item.images?.[0] || 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80'}
                  alt={item.title}
                  style={{ width: '100%', height: 160, objectFit: 'cover' }}
                />
                <div style={{ padding: 16 }}>
                  <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>{item.title}</h3>
                  <p style={{ color: '#717171', fontSize: 14, marginBottom: 12 }}>{item.location.city}, {item.location.country} • ${item.price}/night</p>
                  
                  <div style={{ display: 'flex', gap: 10 }}>
                    <button className="btn-outline" style={{ flex: 1, padding: '8px', fontSize: 13 }} onClick={() => navigate(`/listing/${item._id}`)}>
                      <Eye size={14} style={{ display: 'inline', marginRight: 4 }} /> View
                    </button>
                    <button
                      className="btn-outline"
                      style={{ padding: '8px 12px', borderColor: '#FF385C', color: '#FF385C' }}
                      onClick={() => handleDeleteListing(item._id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      ) : (
        reservations.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: '#717171' }}>
            No guest bookings for your properties yet.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {reservations.map((r) => (
              <div key={r._id} style={{ border: '1px solid #EBEBEB', borderRadius: 12, padding: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 16 }}>Property: {r.listing?.title || 'Hosted Listing'}</div>
                  <div style={{ color: '#717171', fontSize: 14, marginTop: 4 }}>
                    Guest: <strong>{r.user?.name || 'Guest'}</strong> ({r.user?.email}) • {r.guests} guests
                  </div>
                  <div style={{ fontSize: 14, marginTop: 4 }}>
                    Dates: {format(new Date(r.checkIn), 'MMM d, yyyy')} – {format(new Date(r.checkOut), 'MMM d, yyyy')}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color: '#22543D' }}>${r.totalPrice}</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: r.status === 'Confirmed' ? '#22543D' : '#C00000' }}>
                    {r.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      )}
    </div>
  );
}
