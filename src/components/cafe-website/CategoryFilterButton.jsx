'use client';

import { Book, X } from 'lucide-react';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setCategoryFilter } from '../../lib/slices/menuSlice';

export default function CategoryFilterButton() {
    const dispatch = useDispatch();
    const { data: menuData, filters } = useSelector((state) => state.menu);
    const [showModal, setShowModal] = useState(false);

    const categories = Object.keys(menuData || {});
    const selectedCategory = filters.selectedCategory;

    const getCategoryItemCount = (category) => {
        if (!menuData[category]) return 0;

        let count = 0;
        Object.values(menuData[category]).forEach(subCategory => {
            if (Array.isArray(subCategory)) {
                count += subCategory.length;
            }
        });
        return count;
    };

    const handleCategorySelect = (category) => {
        dispatch(setCategoryFilter(category === selectedCategory ? null : category));
        setShowModal(false);
    };

    const activeFiltersCount = (selectedCategory ? 1 : 0) + (filters.foodType === 'veg' ? 1 : 0);

    return (
        <>
            {/* Floating Filter Button */}
            <button
                onClick={() => setShowModal(true)}
                className="fixed bottom-24 right-4 w-14 h-14 bg-black text-white rounded-full shadow-lg hover:bg-gray-800 transition-colors z-30 flex items-center justify-center"
            >
                <div className="flex flex-col items-center gap-[2px]">
                    <Book className="w-4 h-4" />
                    <span className="text-white text-xs" >Menu </span>
                </div>
                {activeFiltersCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                        {activeFiltersCount}
                    </span>
                )}
            </button>

            {/* Modal Overlay */}
            {showModal && (
                <div className="fixed inset-0 bottom-0 bg-black bg-opacity-50 z-[100] flex items-end">
                    <div className="bg-white w-full rounded-t-2xl overflow-hidden shadow-2xl flex flex-col max-h-[80vh]">
                        {/* Header */}
                        <div className="bg-white px-4 py-6 border-b border-gray-100 flex-shrink-0">
                            <div className="flex items-start justify-between">
                                <div>
                                    <h2 className="text-xl font-semibold text-orange-500 mb-1">Menu items</h2>
                                </div>
                                <button
                                    onClick={() => setShowModal(false)}
                                    className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        {/* Category List */}
                        <div className="bg-white flex-1 overflow-y-auto">
                            {categories.map((category) => {
                                const itemCount = getCategoryItemCount(category);
                                const isSelected = selectedCategory === category;

                                return (
                                    <button
                                        key={category}
                                        onClick={() => handleCategorySelect(category)}
                                        className={`w-full flex items-center justify-between px-4 py-4 hover:bg-gray-50 transition-colors border-b border-gray-50 ${isSelected ? 'bg-orange-50' : ''
                                            }`}
                                    >
                                        <span className={`text-lg font-medium ${isSelected ? 'text-orange-500' : 'text-gray-800'
                                            }`}>
                                            {category}
                                        </span>
                                        <span className={`text-lg font-medium ${isSelected ? 'text-orange-500' : 'text-gray-600'
                                            }`}>
                                            {itemCount}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Fixed Clear Filter Button */}
                        {selectedCategory && (
                            <div className="bg-white border-t-2 border-gray-200 flex-shrink-0">
                                <button
                                    onClick={() => handleCategorySelect(null)}
                                    className="w-full flex items-center justify-between px-4 py-4 hover:bg-gray-50 transition-colors bg-gray-50"
                                >
                                    <span className="text-lg font-medium text-gray-800">Show All Categories</span>
                                    <span className="text-sm text-gray-500">Clear</span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}