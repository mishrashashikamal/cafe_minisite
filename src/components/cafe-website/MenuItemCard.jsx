'use client';

import { useState } from 'react';
import { useSelector } from 'react-redux';
import Image from 'next/image';
import { Plus, Minus, Clock, Star } from 'lucide-react';
import { formatCurrency } from '../../lib/utils/billCalculations';

const VegNonVegIcon = ({ type }) => {
    const isVeg = type === 'veg';
    return (
        <div className={`w-4 h-4 border-2 ${isVeg ? 'border-green-600' : 'border-red-600'} flex items-center justify-center`}>
            <div className={`w-2 h-2 rounded-full ${isVeg ? 'bg-green-600' : 'bg-red-600'}`}></div>
        </div>
    );
};

export default function MenuItemCard({ item, onClick, onAddToCart }) {
    const [quantity, setQuantity] = useState(0);
    const [selectedVariation, setSelectedVariation] = useState(null);

    const cartItems = useSelector((state) => state.cart.items);

    // Find current quantity in cart
    const cartItem = cartItems.find(
        (cartItem) => cartItem.menuId === item.id && cartItem.variationId === selectedVariation
    );
    const currentQuantity = cartItem ? cartItem.quantity : 0;

    const hasVariations = item.variations && item.variations.length > 0;
    const displayPrice = hasVariations ? null : item.discountedPrice;
    const originalPrice = hasVariations ? null : item.price;

    const handleAddClick = () => {
        if (hasVariations && !selectedVariation) {
            onClick(); // Open modal for variation selection
            return;
        }

        const newQuantity = currentQuantity + 1;
        onAddToCart(item, selectedVariation, 1, '');
        setQuantity(newQuantity);
    };

    const handleRemoveClick = () => {
        if (currentQuantity > 0) {
            const newQuantity = currentQuantity - 1;
            onAddToCart(item, selectedVariation, -1, '');
            setQuantity(newQuantity);
        }
    };
    console.log(item.image, 'item');

    return (
        <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
            <div className="flex space-x-4">
                <div className="flex-shrink-0">
                    {item.image.url && (
                        <div className="w-20 h-20 relative overflow-hidden rounded-lg bg-gray-100">
                            <Image
                                src={item.image || '/images/default-food.png'}
                                alt={item.name}
                                fill
                                className="object-cover"
                                onError={(e) => {
                                    e.target.src = '/images/default-food.png';
                                }}
                            />
                        </div>
                    )}
                </div>

                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                        <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                                <VegNonVegIcon type={item.type} />
                                {item.isPopular && (
                                    <div className="flex items-center space-x-1">
                                        <Star className="w-3 h-3 fill-orange-400 text-orange-400" />
                                        <span className="text-xs text-orange-600 font-medium">Popular</span>
                                    </div>
                                )}
                            </div>

                            <h4 className="font-semibold text-gray-900 text-sm mb-1 line-clamp-1">
                                {item.name}
                            </h4>

                            <p className="text-xs text-gray-600 mb-2 line-clamp-2">
                                {item.description}
                            </p>

                            <div className="flex items-center space-x-2 mb-2">
                                {displayPrice && (
                                    <div className="flex items-center space-x-2">
                                        <span className="font-bold text-gray-900">{formatCurrency(displayPrice)}</span>
                                        {originalPrice && originalPrice !== displayPrice && (
                                            <span className="text-sm text-gray-500 line-through">{formatCurrency(originalPrice)}</span>
                                        )}
                                    </div>
                                )}

                                {hasVariations && (
                                    <span className="text-sm text-gray-600">Multiple options available</span>
                                )}
                            </div>

                            <div className="flex items-center space-x-1 text-xs text-gray-500">
                                <Clock className="w-3 h-3" />
                                <span>{item.preparationTime} min</span>
                            </div>
                        </div>

                        <div className="flex-shrink-0 ml-4">
                            {currentQuantity > 0 ? (
                                <div className="flex items-center space-x-2">
                                    <button
                                        onClick={handleRemoveClick}
                                        className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center hover:bg-orange-200 transition-colors"
                                    >
                                        <Minus className="w-4 h-4" />
                                    </button>
                                    <span className="font-semibold text-gray-900 min-w-[24px] text-center">
                                        {currentQuantity}
                                    </span>
                                    <button
                                        onClick={handleAddClick}
                                        className="w-8 h-8 rounded-full bg-orange-600 text-white flex items-center justify-center hover:bg-orange-700 transition-colors"
                                    >
                                        <Plus className="w-4 h-4" />
                                    </button>
                                </div>
                            ) : (
                                <button
                                    onClick={handleAddClick}
                                    className="bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-orange-700 transition-colors flex items-center space-x-1"
                                >
                                    <Plus className="w-4 h-4" />
                                    <span>Add</span>
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
