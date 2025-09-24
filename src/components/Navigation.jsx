import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navigation() {
  const location = useLocation();
  
  const navItems = [
    { path: '/', label: 'Country shapes' },
    { path: '/hex', label: 'Country hexagons' },
    { path: '/spikes', label: 'Spikes' },
    { path: '/pins', label: 'Pins' },
  ];

  return (
    <nav className="fixed top-4 left-4 z-50 bg-black/80 backdrop-blur-sm rounded-lg p-2">
      <div className="flex gap-2">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`px-3 py-2 rounded text-sm font-medium transition-colors ${
              location.pathname === item.path
                ? 'bg-white text-black'
                : 'text-white hover:bg-white/20'
            }`}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}