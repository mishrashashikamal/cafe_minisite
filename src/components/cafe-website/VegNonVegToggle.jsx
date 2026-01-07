'use client';

export default function VegNonVegToggle({ currentFilter, onFilterChange }) {
    const filters = [
        { id: 'all', label: 'All', color: 'bg-gray-100 text-gray-700' },
        { id: 'veg', label: 'Veg', color: 'bg-green-100 text-green-700' },
        { id: 'non-veg', label: 'Non-Veg', color: 'bg-red-100 text-red-700' },
    ];

    return (
        <div className="flex space-x-2">
            {filters.map((filter) => (
                <button
                    key={filter.id}
                    onClick={() => onFilterChange(filter.id)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${currentFilter === filter.id
                            ? 'bg-orange-600 text-white'
                            : `${filter.color} hover:opacity-80`
                        }`}
                >
                    {filter.label}
                </button>
            ))}
        </div>
    );
}
