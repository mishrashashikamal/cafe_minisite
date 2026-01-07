'use client';

import { useEffect, useState, Suspense } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'next/navigation';
import { fetchMenu, setFoodTypeFilter } from '../../../lib/slices/menuSlice';
import { addToCart, calculateTotalsWithCafeDetails } from '../../../lib/slices/cartSlice';
import OfferBanner from '../../../components/cafe-website/OfferBanner';
import MenuCategory from '../../../components/cafe-website/MenuCategory';
import MenuItemModal from '../../../components/cafe-website/MenuItemModal';
import CategoryFilterButton from '../../../components/cafe-website/CategoryFilterButton';
import FloatingCartButton from '../../../components/cafe-website/FloatingCartButton';

function MenuPageContent() {
    const dispatch = useDispatch();
    const searchParams = useSearchParams();
    const { data: menuData, loading, error, filters } = useSelector((state) => state.menu);
    const { sessionData } = useSelector((state) => state.auth);
    const { details: cafeDetails } = useSelector((state) => state.cafe);

    const [selectedItem, setSelectedItem] = useState(null);
    const [showItemModal, setShowItemModal] = useState(false);

    const cafeId = searchParams.get('cafeId');
    const hasOffers = sessionData.offers && sessionData.offers.offer;

    useEffect(() => {
        if (cafeId) {
            dispatch(fetchMenu(cafeId));
        }
    }, [cafeId, dispatch]);

    // Recalculate totals when cafe details are loaded
    useEffect(() => {
        if (cafeDetails) {
            dispatch(calculateTotalsWithCafeDetails(cafeDetails));
        }
    }, [cafeDetails, dispatch]);

    const handleAddToCart = (menuItem, variationId, quantity, specialInstructions) => {
        dispatch(addToCart({
            menuItem,
            variationId,
            quantity,
            specialInstructions,
        }));
    };

    const handleItemClick = (item) => {
        setSelectedItem(item);
        setShowItemModal(true);
    };

    const filterMenuItems = (items) => {
        if (filters.foodType === 'veg') {
            return items.filter(item => item.type === 'veg');
        }
        return items;
    };

    const getFilteredMenuData = () => {
        const filteredData = {};

        // First filter by selected category if any
        const categoriesToShow = filters.selectedCategory
            ? [filters.selectedCategory]
            : Object.keys(menuData);

        categoriesToShow.forEach(category => {
            if (!menuData[category]) return;

            const categoryData = {};

            Object.keys(menuData[category]).forEach(subCategory => {
                const filteredItems = filterMenuItems(menuData[category][subCategory]);
                if (filteredItems.length > 0) {
                    categoryData[subCategory] = filteredItems;
                }
            });

            if (Object.keys(categoryData).length > 0) {
                filteredData[category] = categoryData;
            }
        });

        return filteredData;
    };

    if (loading) {
        return (
            <div className="px-4 py-6">
                {hasOffers && (
                    <div className="mb-6 h-32 bg-gray-200 rounded-lg animate-pulse"></div>
                )}

                <div className="mb-6">
                    <div className="w-48 h-8 bg-gray-200 rounded animate-pulse"></div>
                </div>

                <div className="space-y-6">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="space-y-4">
                            <div className="w-32 h-6 bg-gray-200 rounded animate-pulse"></div>
                            <div className="grid gap-4">
                                {[1, 2].map((j) => (
                                    <div key={j} className="bg-white rounded-lg p-4 shadow-md">
                                        <div className="flex space-x-4">
                                            <div className="w-20 h-20 bg-gray-200 rounded-lg animate-pulse"></div>
                                            <div className="flex-1 space-y-2">
                                                <div className="w-3/4 h-4 bg-gray-200 rounded animate-pulse"></div>
                                                <div className="w-full h-3 bg-gray-200 rounded animate-pulse"></div>
                                                <div className="w-1/4 h-4 bg-gray-200 rounded animate-pulse"></div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center min-h-64 px-4">
                <div className="text-center">
                    <h2 className="text-xl font-semibold text-gray-900 mb-2">Unable to load menu</h2>
                    <p className="text-gray-600 mb-4">{error}</p>
                    <button
                        onClick={() => dispatch(fetchMenu(cafeId))}
                        className="bg-orange-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-orange-700 transition-colors"
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    const filteredMenuData = getFilteredMenuData();
    const hasMenuItems = Object.keys(filteredMenuData).length > 0;

    return (
        <div className="pb-6 pt-4">
            {hasOffers && (
                <div className="px-4 pt-6 pb-4">
                    <OfferBanner offer={sessionData.offers} />
                </div>
            )}


            {!hasMenuItems ? (
                <div className="flex items-center justify-center min-h-64 px-4">
                    <div className="text-center">
                        <h2 className="text-xl font-semibold text-gray-900 mb-2">No items found</h2>
                        <p className="text-gray-600">
                            No {filters.foodType === 'veg' ? 'vegetarian' : ''} items available
                            {filters.selectedCategory ? ` in ${filters.selectedCategory}` : ' in this menu'}.
                        </p>
                    </div>
                </div>
            ) : (
                <div className="px-4 space-y-8">
                    {Object.entries(filteredMenuData).map(([category, subCategories]) => (
                        <MenuCategory
                            key={category}
                            categoryName={category}
                            subCategories={subCategories}
                            onItemClick={handleItemClick}
                            onAddToCart={handleAddToCart}
                        />
                    ))}
                </div>
            )}

            {showItemModal && selectedItem && (
                <MenuItemModal
                    item={selectedItem}
                    onClose={() => setShowItemModal(false)}
                    onAddToCart={handleAddToCart}
                />
            )}

            <CategoryFilterButton />
            <FloatingCartButton />
        </div>
    );
}

function MenuPageLoading() {
    return (
        <div className="px-4 py-6">
            <div className="mb-6 h-32 bg-gray-200 rounded-lg animate-pulse"></div>

            <div className="space-y-6">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="space-y-4">
                        <div className="w-32 h-6 bg-gray-200 rounded animate-pulse"></div>
                        <div className="grid gap-4">
                            {[1, 2].map((j) => (
                                <div key={j} className="bg-white rounded-lg p-4 shadow-md">
                                    <div className="flex space-x-4">
                                        <div className="w-20 h-20 bg-gray-200 rounded-lg animate-pulse"></div>
                                        <div className="flex-1 space-y-2">
                                            <div className="w-3/4 h-4 bg-gray-200 rounded animate-pulse"></div>
                                            <div className="w-full h-3 bg-gray-200 rounded animate-pulse"></div>
                                            <div className="w-1/4 h-4 bg-gray-200 rounded animate-pulse"></div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function MenuPage() {
    return (
        <Suspense fallback={<MenuPageLoading />}>
            <MenuPageContent />
        </Suspense>
    );
}
