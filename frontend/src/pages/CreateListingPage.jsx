import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Home, Plus, Image as ImageIcon, Check } from 'lucide-react';

export default function CreateListingPage({ onOpenAuth }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Beachfront');
  const [propertyType, setPropertyType] = useState('Entire villa');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');
  const [address, setAddress] = useState('');
  const [price, setPrice] = useState('250');
  const [guests, setGuests] = useState('4');
  const [bedrooms, setBedrooms] = useState('2');
  const [beds, setBeds] = useState('2');
  const [baths, setBaths] = useState('2');
  const [imageUrls, setImageUrls] = useState([
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
  ]);
  const [newImage, setNewImage] = useState('');
  const [amenities, setAmenities] = useState('Wifi, Air conditioning, Kitchen, Pool, Free parking');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!user) {
    return (
      <div className="container" style={{ padding: '80px 0', textAlign: 'center' }}>
        <Home size={48} color="#FF385C" style={{ marginBottom: 16 }} />
        <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>Please Log In to List Your Property</h2>
        <p style={{ color: '#717171', marginBottom: 24 }}>You must be logged in to create and manage property listings.</p>
        <button className="btn-primary" onClick={() => onOpenAuth('login')}>Log In Now</button>
      </div>
    );
  }

  const handleAddImage = () => {
    if (newImage.trim()) {
      setImageUrls([...imageUrls, newImage.trim()]);
      setNewImage('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (imageUrls.length === 0) {
      setError('Please add at least one property image URL.');
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post('/api/listings', {
        title,
        description,
        category,
        propertyType,
        city,
        country,
        address,
        price,
        guests,
        bedrooms,
        beds,
        baths,
        images: imageUrls,
        amenities: amenities.split(',').map(s => s.trim()).filter(Boolean),
      });

      navigate(`/listing/${res.data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create listing.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ maxWidth: 800, padding: '40px 24px 80px 24px' }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>Airbnb Your Home</h1>
        <p style={{ color: '#717171', fontSize: 16 }}>
          Publish your property listing and start earning by hosting guests from around the globe.
        </p>
      </div>

      {error && <div className="alert-danger">{error}</div>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div className="form-group">
          <label className="form-label">Property Title</label>
          <input
            type="text"
            required
            className="form-input"
            placeholder="e.g. Modern Oceanfront Villa with Infinity Pool"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div className="form-group">
            <label className="form-label">Category</label>
            <select className="form-input" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="Beachfront">Beachfront</option>
              <option value="Cabins">Cabins</option>
              <option value="Iconic Cities">Iconic Cities</option>
              <option value="Amazing Pools">Amazing Pools</option>
              <option value="Countryside">Countryside</option>
              <option value="Lakefront">Lakefront</option>
              <option value="Tropical">Tropical</option>
              <option value="Design">Design</option>
              <option value="Trending">Trending</option>
              <option value="Mansions">Mansions</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Property Type</label>
            <input
              type="text"
              required
              className="form-input"
              placeholder="e.g. Entire villa, Private apartment"
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Description</label>
          <textarea
            required
            className="form-input"
            style={{ height: 120 }}
            placeholder="Describe what makes your space special, neighborhood highlights, and key amenities..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div className="form-group">
            <label className="form-label">City</label>
            <input
              type="text"
              required
              className="form-input"
              placeholder="e.g. Malibu, Paris, Tokyo"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Country</label>
            <input
              type="text"
              required
              className="form-input"
              placeholder="e.g. United States, France"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          <div className="form-group">
            <label className="form-label">Price ($/night)</label>
            <input
              type="number"
              required
              min="1"
              className="form-input"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Max Guests</label>
            <input
              type="number"
              required
              min="1"
              className="form-input"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Bedrooms</label>
            <input
              type="number"
              required
              min="1"
              className="form-input"
              value={bedrooms}
              onChange={(e) => setBedrooms(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Baths</label>
            <input
              type="number"
              required
              min="1"
              className="form-input"
              value={baths}
              onChange={(e) => setBaths(e.target.value)}
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Amenities (Comma-separated)</label>
          <input
            type="text"
            className="form-input"
            placeholder="Wifi, Pool, Hot tub, Free parking, Ocean view"
            value={amenities}
            onChange={(e) => setAmenities(e.target.value)}
          />
        </div>

        {/* Image URLs Manager */}
        <div className="form-group">
          <label className="form-label">Property Image URLs</label>
          <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
            <input
              type="url"
              className="form-input"
              style={{ flex: 1 }}
              placeholder="https://images.unsplash.com/..."
              value={newImage}
              onChange={(e) => setNewImage(e.target.value)}
            />
            <button type="button" className="btn-outline" onClick={handleAddImage}>
              <Plus size={18} /> Add Image
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 12 }}>
            {imageUrls.map((url, i) => (
              <div key={i} style={{ position: 'relative', height: 100, borderRadius: 8, overflow: 'hidden', border: '1px solid #DDDDDD' }}>
                <img src={url} alt={`Listing ${i}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <button
                  type="button"
                  style={{ position: 'absolute', top: 4, right: 4, background: 'rgba(0,0,0,0.6)', color: 'white', borderRadius: '50%', width: 22, height: 22 }}
                  onClick={() => setImageUrls(imageUrls.filter((_, idx) => idx !== i))}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>

        <button type="submit" className="btn-primary" style={{ padding: '16px 0', fontSize: 16 }} disabled={loading}>
          {loading ? 'Publishing Listing...' : 'Publish Listing to Airbnb'}
        </button>
      </form>
    </div>
  );
}
