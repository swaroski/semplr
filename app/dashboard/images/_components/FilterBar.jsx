"use client";

export default function FilterBar({ value, onChange }) {
  const filters = [
    { id: 'all', label: 'All' },
    { id: 'logos', label: 'Logos' },
    { id: 'stickers', label: 'Stickers' },
    { id: 'portraits', label: 'Portraits' }
  ];

  return (
    <div className="flex gap-2">
      {filters.map((filter) => (
        <button
          key={filter.id}
          onClick={() => onChange(filter.id)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors
            ${value === filter.id 
              ? 'bg-primary text-white' 
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}