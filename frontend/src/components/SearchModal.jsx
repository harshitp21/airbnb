import React, { useState } from 'react';
import { X, Search } from 'lucide-react';

export default function SearchModal({ isOpen, onClose, onSearch }) {
  const [search, setSearch] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [guests, setGuests] = useState('1');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ search, minPrice, maxPrice, guests });
    onClose();
  };

  const handleClear = () => {
    setSearch('');
    setMinPrice('');
    setMaxPrice('');
    setGuests('1');
    onSearch({ search: '', minPrice: '', maxPrice: '', guests: '' });
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">Search & Filter Stays</div>
          <button className="modal-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form className="modal-body" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Destination / City / Keyword</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g. Paris, Malibu, Zermatt..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div className="form-group">
              <label className="form-label">Min Price ($/night)</label>
              <input
                type="number"
                className="form-input"
                placeholder="50"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Max Price ($/night)</label>
              <input
                type="number"
                className="form-input"
                placeholder="1000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Guests</label>
            <select
              className="form-input"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
            >
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="4">4 Guests</option>
              <option value="6">6+ Guests</option>
            </select>
          </div>

          <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
            <button type="button" className="btn-outline" style={{ flex: 1 }} onClick={handleClear}>
              Clear All
            </button>
            <button type="submit" className="btn-primary" style={{ flex: 2 }}>
              <Search size={18} /> Search Stays
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
