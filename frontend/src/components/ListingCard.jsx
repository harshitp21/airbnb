import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Star } from 'lucide-react';

export default function ListingCard({ listing }) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const navigate = useNavigate();

  const toggleWishlist = (e) => {
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  const imageSrc = listing.images && listing.images.length > 0
    ? listing.images[0]
    : 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80';

  return (
    <div className="listing-card" onClick={() => navigate(`/listing/${listing._id}`)}>
      <div className="card-image-wrapper">
        <img src={imageSrc} alt={listing.title} loading="lazy" />
        <button
          className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
          onClick={toggleWishlist}
          title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart size={24} fill={isWishlisted ? '#FF385C' : 'rgba(0,0,0,0.4)'} color="white" />
        </button>
      </div>

      <div className="card-info">
        <div className="card-header-row">
          <div className="card-title">{listing.location.city}, {listing.location.country}</div>
          <div className="card-rating">
            <Star size={14} fill="#222222" color="#222222" />
            <span>{listing.rating ? listing.rating.toFixed(2) : 'New'}</span>
          </div>
        </div>

        <div className="card-location">{listing.propertyType} • {listing.title}</div>

        <div className="card-price">
          <span className="price-val">${listing.price}</span>
          <span className="price-night"> night</span>
        </div>
      </div>
    </div>
  );
}
