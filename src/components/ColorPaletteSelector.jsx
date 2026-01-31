import React from 'react';
import { FiCheck } from 'react-icons/fi';

const ColorPaletteSelector = ({ selectedColors, onColorChange }) => {
  // Professional color palettes for resumes (ATS-friendly colors)
  const colorPalettes = [
    {
      name: 'Classic Black',
      colors: ['#000000', '#333333', '#666666'],
      description: 'Traditional and professional'
    },
    {
      name: 'Navy Blue',
      colors: ['#1e40af', '#3b82f6', '#60a5fa'],
      description: 'Professional and trustworthy'
    },
    {
      name: 'Deep Blue',
      colors: ['#2563eb', '#1e40af', '#1e3a8a'],
      description: 'Modern and confident'
    },
    {
      name: 'Forest Green',
      colors: ['#166534', '#22c55e', '#4ade80'],
      description: 'Professional and fresh'
    },
    {
      name: 'Burgundy',
      colors: ['#7f1d1d', '#dc2626', '#ef4444'],
      description: 'Elegant and sophisticated'
    },
    {
      name: 'Slate Gray',
      colors: ['#475569', '#64748b', '#94a3b8'],
      description: 'Modern and neutral'
    },
    {
      name: 'Teal',
      colors: ['#0f766e', '#14b8a6', '#5eead4'],
      description: 'Professional and distinctive'
    },
    {
      name: 'Purple',
      colors: ['#6b21a8', '#9333ea', '#a855f7'],
      description: 'Creative and professional'
    }
  ];

  const isSelected = (palette) => {
    return JSON.stringify(palette.colors) === JSON.stringify(selectedColors || []);
  };

  return (
    <div className="bg-white shadow-md rounded p-4">
      <h2 className="text-xl font-semibold mb-4">Color Palette</h2>
      <p className="text-sm text-gray-600 mb-4">
        Choose a professional color scheme for your resume. All colors are ATS-friendly.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {colorPalettes.map((palette, index) => (
          <button
            key={index}
            onClick={() => onColorChange(palette.colors)}
            className={`relative p-3 border-2 rounded-lg hover:shadow-md transition-all ${
              isSelected(palette)
                ? 'border-blue-600 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
            title={palette.description}
          >
            {isSelected(palette) && (
              <div className="absolute top-1 right-1 bg-blue-600 text-white rounded-full p-1">
                <FiCheck className="h-3 w-3" />
              </div>
            )}
            <div className="flex gap-1 mb-2 justify-center">
              {palette.colors.map((color, colorIndex) => (
                <div
                  key={colorIndex}
                  className="w-8 h-8 rounded border border-gray-300"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
            <p className="text-xs font-medium text-gray-700">{palette.name}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ColorPaletteSelector;
