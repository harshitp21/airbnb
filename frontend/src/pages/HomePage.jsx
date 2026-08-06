import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Categories from '../components/Categories';
import ListingCard from '../components/ListingCard';
import { Sparkles, MapPin } from 'lucide-react';
import { getFilteredFallbackListings } from '../data/fallbackListings';

export default function HomePage({ searchFilters }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchListings();
  }, [activeCategory, searchFilters]);

  const fetchListings = async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (activeCategory && activeCategory !== 'All') {
        params.category = activeCategory;
      }
      if (searchFilters.search) params.search = searchFilters.search;
      if (searchFilters.minPrice) params.minPrice = searchFilters.minPrice;
      if (searchFilters.maxPrice) params.maxPrice = searchFilters.maxPrice;
      if (searchFilters.guests) params.guests = searchFilters.guests;

      const res = await axios.get('/api/listings', { params });
      if (Array.isArray(res.data) && res.data.length > 0) {
        setListings(res.data);
      } else {
        setListings(getFilteredFallbackListings(activeCategory, searchFilters));
      }
    } catch (err) {
      console.warn('Backend endpoint unavailable, rendering client fallback listings:', err);
      setListings(getFilteredFallbackListings(activeCategory, searchFilters));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Categories activeCategory={activeCategory} onSelectCategory={setActiveCategory} />

      <main className="container">
        {/* Active Filter Banner */}
        {searchFilters.search && (
          <div style={{ marginTop: 20, fontSize: 18, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
            <MapPin size={20} color="#FF385C" /> Search results for "{searchFilters.search}"
          </div>
        )}

        {loading ? (
          <div style={{ padding: '80px 0', textAlign: 'center', color: '#717171' }}>
            <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 12 }}>Loading stunning stays...</div>
            <div style={{ width: 40, height: 40, border: '4px solid #DDDDDD', borderTopColor: '#FF385C', borderRadius: '50%', margin: '0 auto', animation: 'spin 1s linear infinite' }} />
            <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
          </div>
        ) : error ? (
          <div className="alert-danger" style={{ marginTop: 32 }}>{error}</div>
        ) : listings.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '90px 0' }}>
            <Sparkles size={48} color="#FF385C" style={{ marginBottom: 16 }} />
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>No stays found matching your criteria</h2>
            <p style={{ color: '#717171', fontSize: 15 }}>Try clearing filters or searching for a different destination.</p>
          </div>
        ) : (
          <div className="listings-grid">
            {listings.map((listing) => (
              <ListingCard key={listing._id} listing={listing} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
