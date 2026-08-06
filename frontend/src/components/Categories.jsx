import React from 'react';
import {
  Compass,
  Umbrella,
  Trees,
  Building2,
  Waves,
  Mountain,
  Palmtree,
  Sparkles,
  Flame,
  Castle,
} from 'lucide-react';

const categories = [
  { label: 'All', icon: Compass },
  { label: 'Beachfront', icon: Umbrella },
  { label: 'Cabins', icon: Trees },
  { label: 'Iconic Cities', icon: Building2 },
  { label: 'Amazing Pools', icon: Waves },
  { label: 'Countryside', icon: Mountain },
  { label: 'Lakefront', icon: Waves },
  { label: 'Tropical', icon: Palmtree },
  { label: 'Design', icon: Sparkles },
  { label: 'Trending', icon: Flame },
  { label: 'Mansions', icon: Castle },
];

export default function Categories({ activeCategory, onSelectCategory }) {
  return (
    <div style={{ borderBottom: '1px solid #EBEBEB', backgroundColor: '#ffffff' }}>
      <div className="container">
        <div className="category-container">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.label;
            return (
              <div
                key={cat.label}
                className={`category-item ${isActive ? 'active' : ''}`}
                onClick={() => onSelectCategory(cat.label)}
              >
                <Icon size={24} strokeWidth={isActive ? 2.2 : 1.8} />
                <span>{cat.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
