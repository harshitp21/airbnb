import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Luggage, Calendar, MapPin, DollarSign, XCircle } from 'lucide-react';
import { format } from 'date-fns';

export default function MyTripsPage({ onOpenAuth }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      fetchTrips();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchTrips = async () => {
    try {
      const res = await axios.get('/api/bookings/my-trips');
      setBookings(res.data);
    } catch (err) {
      setError('Failed to fetch your trips.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this reservation?')) return;

    try {
      await axios.delete(`/api/bookings/${bookingId}`);
      fetchTrips();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to cancel booking.');
    }
  };

  if (!user) {
    return (
      <div className="container" style={{ padding: '80px 0', textAlign: 'center' }}>
        <Luggage size={48} color="#FF385C" style={{ marginBottom: 16 }} />
        <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>Log In to View Your Trips</h2>
        <p style={{ color: '#717171', marginBottom: 24 }}>Booked reservations and past stays will appear here.</p>
        <button className="btn-primary" onClick={() => onOpenAuth('login')}>Log In Now</button>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '40px 24px 80px 24px' }}>
      <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>My Trips & Stays</h1>
      <p style={{ color: '#717171', marginBottom: 32 }}>Manage your upcoming reservations and past vacation trips.</p>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '60px 0', color: '#717171' }}>Loading your trips...</div>
      ) : error ? (
        <div className="alert-danger">{error}</div>
      ) : bookings.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '80px 0', border: '1px dashed #DDDDDD', borderRadius: 16 }}>
          <Luggage size={48} color="#717171" style={{ marginBottom: 16 }} />
          <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>No trips booked... yet!</h3>
          <p style={{ color: '#717171', marginBottom: 20 }}>Time to dust off your bags and start planning your next getaway.</p>
          <button className="btn-primary" onClick={() => navigate('/')}>Explore Stays</button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 24 }}>
          {bookings.map((b) => {
            const l = b.listing;
            if (!l) return null;
            const img = l.images && l.images[0] ? l.images[0] : 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80';
            const isCancelled = b.status === 'Cancelled';

            return (
              <div
                key={b._id}
                style={{
                  border: '1px solid #EBEBEB',
                  borderRadius: 16,
                  overflow: 'hidden',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
                  opacity: isCancelled ? 0.7 : 1,
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={{ position: 'relative', height: 180 }}>
                  <img src={img} alt={l.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div
                    style={{
                      position: 'absolute',
                      top: 12,
                      right: 12,
                      backgroundColor: isCancelled ? '#C00000' : '#22543D',
                      color: 'white',
                      fontSize: 12,
                      fontWeight: 700,
                      padding: '4px 10px',
                      borderRadius: 12,
                    }}
                  >
                    {b.status}
                  </div>
                </div>

                <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                  <h3 style={{ fontSize: 18, fontWeight: 700, cursor: 'pointer' }} onClick={() => navigate(`/listing/${l._id}`)}>
                    {l.title}
                  </h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#717171', fontSize: 14 }}>
                    <MapPin size={16} /> {l.location.city}, {l.location.country}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 600, marginTop: 4 }}>
                    <Calendar size={16} color="#FF385C" />
                    <span>{format(new Date(b.checkIn), 'MMM d, yyyy')}</span> – <span>{format(new Date(b.checkOut), 'MMM d, yyyy')}</span>
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 800, marginTop: 8 }}>
                    Total Paid: ${b.totalPrice}
                  </div>

                  {!isCancelled && (
                    <button
                      className="btn-outline"
                      style={{ marginTop: 12, borderColor: '#FF385C', color: '#FF385C', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
                      onClick={() => handleCancelBooking(b._id)}
                    >
                      <XCircle size={16} /> Cancel Reservation
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
