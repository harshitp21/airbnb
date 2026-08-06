import React from 'react';
import { Globe, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-content">
          <div>
            © 2025 Airbnb Clone, Inc. · Terms · Sitemap · Privacy · Your Privacy Choices
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600 }}>
              <Globe size={16} /> English (US)
            </span>
            <span style={{ fontWeight: 600 }}>$ USD</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              Made with <Heart size={14} fill="#FF385C" color="#FF385C" /> MERN Stack
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
