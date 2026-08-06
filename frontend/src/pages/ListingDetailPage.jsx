import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Star, MapPin, Share2, Heart, ShieldCheck, Check, Calendar, Users, Award } from 'lucide-react';
import { fallbackProperties } from '../data/fallbackListings';

export default function ListingDetailPage({ onOpenAuth }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [listing, setListing] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Booking Widget State
  const defaultCheckIn = new Date().toISOString().split('T')[0];
  const defaultCheckOut = new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0];
  const [checkIn, setCheckIn] = useState(defaultCheckIn);
  const [checkOut, setCheckOut] = useState(defaultCheckOut);
  const [guestsCount, setGuestsCount] = useState(1);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingError, setBookingError] = useState('');
  const [isReserving, setIsReserving] = useState(false);

  // Review Submission State
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState('');

  useEffect(() => {
    fetchListingDetails();
    fetchReviews();
  }, [id]);

  const fetchListingDetails = async () => {
    try {
      const res = await axios.get(`/api/listings/${id}`);
      if (res.data && res.data.title) {
        setListing(res.data);
      } else {
        const found = fallbackProperties.find(p => p._id === id) || fallbackProperties[0];
        setListing(found);
      }
    } catch (err) {
      console.warn('Listing API unavailable, rendering client fallback listing detail:', err);
      const found = fallbackProperties.find(p => p._id === id) || fallbackProperties[0];
      setListing(found);
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const res = await axios.get(`/api/reviews/listing/${id}`);
      setReviews(res.data);
    } catch (err) {
      console.error('Error loading reviews');
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 0', color: '#717171' }}>
        <h2>Loading property details...</h2>
      </div>
    );
  }

  if (error || !listing) {
    return (
      <div className="container" style={{ padding: '60px 0' }}>
        <div className="alert-danger">{error || 'Property not found.'}</div>
        <button className="btn-outline" onClick={() => navigate('/')}>Back to Home</button>
      </div>
    );
  }

  // Calculate pricing breakdown
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const nights = Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)));
  const basePrice = listing.price * nights;
  const cleaningFee = 60;
  const serviceFee = Math.round(basePrice * 0.12);
  const totalPrice = basePrice + cleaningFee + serviceFee;

  const handleBooking = async () => {
    if (!user) {
      onOpenAuth('login');
      return;
    }

    setBookingError('');
    setIsReserving(true);
    try {
      await axios.post('/api/bookings', {
        listingId: listing._id,
        checkIn,
        checkOut,
        guests: guestsCount,
      });

      setBookingSuccess(true);
      setTimeout(() => {
        navigate('/trips');
      }, 1500);
    } catch (err) {
      setBookingError(err.response?.data?.message || 'Failed to complete reservation.');
    } finally {
      setIsReserving(false);
    }
  };

  const handleAddReview = async (e) => {
    e.preventDefault();
    if (!user) {
      onOpenAuth('login');
      return;
    }
    if (!newComment) return;

    try {
      await axios.post('/api/reviews', {
        listingId: listing._id,
        rating: newRating,
        comment: newComment,
      });

      setNewComment('');
      setReviewSuccess('Thank you for your review!');
      fetchReviews();
      fetchListingDetails();
      setTimeout(() => setReviewSuccess(''), 3000);
    } catch (err) {
      console.error('Failed to post review');
    }
  };

  const images = listing.images && listing.images.length > 0 ? listing.images : [
    'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
  ];

  return (
    <div className="detail-container">
      {/* Title & Actions */}
      <h1 className="detail-title">{listing.title}</h1>
      <div className="detail-meta">
        <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontWeight: 600 }}>
          <Star size={16} fill="#222222" /> {listing.rating ? listing.rating.toFixed(2) : 'New'} ({reviews.length} reviews)
        </span>
        <span>•</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <MapPin size={16} /> {listing.location.city}, {listing.location.country}
        </span>
      </div>

      {/* Image Gallery */}
      <div className="image-gallery-grid">
        <div className="gallery-main">
          <img src={images[0]} alt={listing.title} />
        </div>
        <div className="gallery-sub">
          <img src={images[1] || images[0]} alt="View 2" />
          <img src={images[2] || images[0]} alt="View 3" />
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="detail-layout">
        <div>
          {/* Host Info */}
          <div className="host-section">
            <img
              src={listing.host?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80'}
              alt={listing.host?.name || 'Host'}
              className="host-avatar"
            />
            <div>
              <h3 style={{ fontSize: 18, fontWeight: 600 }}>
                {listing.propertyType} hosted by {listing.host?.name || 'Superhost'}
              </h3>
              <p style={{ color: '#717171', fontSize: 14 }}>
                {listing.guests} guests • {listing.bedrooms} bedrooms • {listing.beds} beds • {listing.baths} baths
              </p>
            </div>
          </div>

          {/* Highlights */}
          <div style={{ padding: '24px 0', borderBottom: '1px solid #EBEBEB', display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ display: 'flex', gap: 16 }}>
              <Award size={24} color="#FF385C" />
              <div>
                <div style={{ fontWeight: 600 }}>Experienced Superhost</div>
                <div style={{ color: '#717171', fontSize: 14 }}>Superhosts are experienced, highly rated hosts committed to great stays.</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 16 }}>
              <ShieldCheck size={24} color="#FF385C" />
              <div>
                <div style={{ fontWeight: 600 }}>Great Check-in Experience</div>
                <div style={{ color: '#717171', fontSize: 14 }}>100% of recent guests gave the check-in process a 5-star rating.</div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div style={{ padding: '24px 0', borderBottom: '1px solid #EBEBEB' }}>
            <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>About this space</h3>
            <p style={{ fontSize: 16, lineHeight: 1.6, color: '#222222', whiteSpace: 'pre-line' }}>
              {listing.description}
            </p>
          </div>

          {/* Amenities */}
          <div style={{ padding: '24px 0', borderBottom: '1px solid #EBEBEB' }}>
            <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>What this place offers</h3>
            <div className="amenities-grid">
              {(listing.amenities || ['Wifi', 'Air conditioning', 'Kitchen', 'Pool', 'Free parking']).map((amenity, idx) => (
                <div key={idx} className="amenity-chip">
                  <Check size={18} color="#FF385C" /> {amenity}
                </div>
              ))}
            </div>
          </div>

          {/* Reviews Section */}
          <div style={{ padding: '32px 0' }}>
            <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 24, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Star fill="#222222" size={20} /> {listing.rating ? listing.rating.toFixed(2) : '5.0'} · {reviews.length} Reviews
            </h3>

            {/* Submit Review Form */}
            {user && (
              <form onSubmit={handleAddReview} style={{ backgroundColor: '#F7F7F7', padding: 20, borderRadius: 12, marginBottom: 32 }}>
                <h4 style={{ fontSize: 16, fontWeight: 600, marginBottom: 12 }}>Leave a Review for Host</h4>
                {reviewSuccess && <div className="alert-success">{reviewSuccess}</div>}
                
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                  <span style={{ fontSize: 14, fontWeight: 600 }}>Rating:</span>
                  <select
                    className="form-input"
                    style={{ padding: '6px 12px' }}
                    value={newRating}
                    onChange={(e) => setNewRating(e.target.value)}
                  >
                    <option value="5">5 - Excellent ★★★★★</option>
                    <option value="4">4 - Good ★★★★</option>
                    <option value="3">3 - Average ★★★</option>
                    <option value="2">2 - Poor ★★</option>
                    <option value="1">1 - Terrible ★</option>
                  </select>
                </div>

                <textarea
                  className="form-input"
                  style={{ width: '100%', height: 80, marginBottom: 12 }}
                  placeholder="Share details of your stay..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  required
                />
                <button type="submit" className="btn-primary" style={{ padding: '8px 16px', fontSize: 14 }}>
                  Submit Review
                </button>
              </form>
            )}

            {/* Review List */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 24 }}>
              {reviews.map((rev) => (
                <div key={rev._id} style={{ border: '1px solid #EBEBEB', borderRadius: 12, padding: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                    <img
                      src={rev.user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80'}
                      alt={rev.user?.name || 'Reviewer'}
                      style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }}
                    />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{rev.user?.name || 'Verified Guest'}</div>
                      <div style={{ fontSize: 12, color: '#717171' }}>Rating: {rev.rating} ★</div>
                    </div>
                  </div>
                  <p style={{ fontSize: 14, color: '#222222', lineHeight: 1.5 }}>"{rev.comment}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Booking Card Sticky Widget */}
        <div>
          <div className="booking-card-widget">
            <div className="booking-price-header">
              <div>
                <span style={{ fontSize: 24, fontWeight: 800 }}>${listing.price}</span>
                <span style={{ color: '#717171' }}> / night</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 14, fontWeight: 600 }}>
                <Star size={14} fill="#222222" /> {listing.rating ? listing.rating.toFixed(2) : 'New'}
              </div>
            </div>

            {bookingSuccess && <div className="alert-success">Reservation Confirmed! Redirecting to trips...</div>}
            {bookingError && <div className="alert-danger">{bookingError}</div>}

            <div className="booking-dates-box">
              <div className="date-split">
                <div className="date-input-wrap">
                  <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase' }}>CHECK-IN</div>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    style={{ border: 'none', width: '100%', fontSize: 14 }}
                  />
                </div>
                <div className="date-input-wrap">
                  <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase' }}>CHECKOUT</div>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    style={{ border: 'none', width: '100%', fontSize: 14 }}
                  />
                </div>
              </div>
              <div className="guest-select-wrap">
                <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase' }}>GUESTS</div>
                <select
                  value={guestsCount}
                  onChange={(e) => setGuestsCount(Number(e.target.value))}
                  style={{ border: 'none', width: '100%', fontSize: 14, background: 'transparent' }}
                >
                  {[...Array(listing.guests || 4)].map((_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1} guest{i > 0 ? 's' : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              className="btn-primary"
              style={{ width: '100%', padding: '14px 0', fontSize: 16 }}
              onClick={handleBooking}
              disabled={isReserving}
            >
              {isReserving ? 'Reserving...' : user ? 'Reserve Stay' : 'Log in to Reserve'}
            </button>

            <p style={{ textAlign: 'center', fontSize: 13, color: '#717171', marginTop: 12 }}>
              You won't be charged yet
            </p>

            <div className="price-summary">
              <div className="price-row">
                <span>${listing.price} x {nights} nights</span>
                <span>${basePrice}</span>
              </div>
              <div className="price-row">
                <span>Cleaning fee</span>
                <span>${cleaningFee}</span>
              </div>
              <div className="price-row">
                <span>Airbnb service fee</span>
                <span>${serviceFee}</span>
              </div>
              <div className="price-row price-row-total">
                <span>Total before taxes</span>
                <span>${totalPrice}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
