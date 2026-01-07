'use client';

import { useState } from 'react';
import { useSelector } from 'react-redux';
import Image from 'next/image';
import { X, Plus, Minus, Clock, Star } from 'lucide-react';
import { formatCurrency } from '../../lib/utils/billCalculations';

const VegNonVegIcon = ({ type }) => {
    const isVeg = type === 'veg';
    return (
        <div className={`w-5 h-5 border-2 ${isVeg ? 'border-green-600' : 'border-red-600'} flex items-center justify-center`}>
            <div className={`w-2.5 h-2.5 rounded-full ${isVeg ? 'bg-green-600' : 'bg-red-600'}`}></div>
        </div>
    );
};

export default function MenuItemModal({ item, onClose, onAddToCart }) {
    const [selectedVariation, setSelectedVariation] = useState(
        item.variations?.find(v => v.isDefault)?.id || item.variations?.[0]?.id || null
    );
    const [quantity, setQuantity] = useState(1);
    const [specialInstructions, setSpecialInstructions] = useState('');

    const cartItems = useSelector((state) => state.cart.items);

    const hasVariations = item.variations && item.variations.length > 0;
    const selectedVariationData = hasVariations
        ? item.variations.find(v => v.id === selectedVariation)
        : null;

    const displayPrice = selectedVariationData
        ? selectedVariationData.discountedPrice
        : item.discountedPrice;
    const originalPrice = selectedVariationData
        ? selectedVariationData.price
        : item.price;

    // Find current quantity in cart for this specific variation
    const cartItem = cartItems.find(
        (cartItem) => cartItem.menuId === item.id && cartItem.variationId === selectedVariation
    );
    const currentCartQuantity = cartItem ? cartItem.quantity : 0;

    const handleAddToCart = () => {
        onAddToCart(item, selectedVariation, quantity, specialInstructions);
        onClose();
    };

    const totalPrice = displayPrice * quantity;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end">
            <div className="bg-white w-full max-h-[90vh] rounded-t-xl overflow-y-auto">
                <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-gray-900">Item Details</h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="p-4 space-y-4">
                    <div className="flex space-x-4">
                        <div className="w-24 h-24 relative overflow-hidden rounded-lg bg-gray-100 flex-shrink-0">
                            <Image
                                src={item.image || '/images/default-food.svg'}
                                alt={item.name}
                                fill
                                className="object-cover"
                                onError={(e) => {
                                    e.target.src = '/images/default-food.svg';
                                }}
                            />
                        </div>

                        <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                                <VegNonVegIcon type={item.type} />
                                {item.isPopular && (
                                    <div className="flex items-center space-x-1">
                                        <Star className="w-4 h-4 fill-orange-400 text-orange-400" />
                                        <span className="text-sm text-orange-600 font-medium">Popular</span>
                                    </div>
                                )}
                            </div>

                            <h3 className="font-semibold text-gray-900 text-lg mb-1">
                                {item.name}
                            </h3>

                            <p className="text-sm text-gray-600 mb-2">
                                {item.description}
                            </p>

                            <div className="flex items-center space-x-1 text-sm text-gray-500">
                                <Clock className="w-4 h-4" />
                                <span>{item.preparationTime} min</span>
                            </div>
                        </div>
                    </div>

                    {hasVariations && (
                        <div className="space-y-3">
                            <h4 className="font-semibold text-gray-900">Choose Size/Variation</h4>
                            <div className="space-y-2">
                                {item.variations.map((variation) => (
                                    <label
                                        key={variation.id}
                                        className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-colors ${selectedVariation === variation.id
                                            ? 'border-orange-500 bg-orange-50'
                                            : 'border-gray-200 hover:border-gray-300'
                                            }`}
                                    >
                                        <div className="flex items-center space-x-3">
                                            <input
                                                type="radio"
                                                name="variation"
                                                value={variation.id}
                                                checked={selectedVariation === variation.id}
                                                onChange={() => setSelectedVariation(variation.id)}
                                                className="text-orange-600 focus:ring-orange-500"
                                            />
                                            <div>
                                                <div className="font-medium text-gray-900">
                                                    {variation.variationName}
                                                </div>
                                                {variation.size && (
                                                    <div className="text-sm text-gray-500">
                                                        Size: {variation.size}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <div className="text-right">
                                            <div className="font-semibold text-gray-900">
                                                {formatCurrency(variation.discountedPrice)}
                                            </div>
                                            {variation.price !== variation.discountedPrice && (
                                                <div className="text-sm text-gray-500 line-through">
                                                    {formatCurrency(variation.price)}
                                                </div>
                                            )}
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </div>
                    )}

                    {!hasVariations && (
                        <div className="flex items-center space-x-2">
                            <span className="text-xl font-bold text-gray-900">{formatCurrency(displayPrice)}</span>
                            {originalPrice && originalPrice !== displayPrice && (
                                <span className="text-lg text-gray-500 line-through">{formatCurrency(originalPrice)}</span>
                            )}
                        </div>
                    )}

                    <div className="space-y-3">
                        <h4 className="font-semibold text-gray-900">Special Instructions (Optional)</h4>
                        <textarea
                            value={specialInstructions}
                            onChange={(e) => setSpecialInstructions(e.target.value)}
                            placeholder="Any special requests? (e.g., extra spicy, no onions)"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 resize-none"
                            rows={3}
                            maxLength={200}
                        />
                        <div className="text-right text-xs text-gray-500">
                            {specialInstructions.length}/200
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <div>
                            <span className="text-sm text-gray-600">Quantity</span>
                            {currentCartQuantity > 0 && (
                                <div className="text-xs text-orange-600">
                                    {currentCartQuantity} already in cart
                                </div>
                            )}
                        </div>

                        <div className="flex items-center space-x-3">
                            <button
                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                disabled={quantity <= 1}
                                className="w-10 h-10 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                <Minus className="w-5 h-5" />
                            </button>

                            <span className="font-semibold text-lg min-w-[32px] text-center">
                                {quantity}
                            </span>

                            <button
                                onClick={() => setQuantity(quantity + 1)}
                                className="w-10 h-10 rounded-full bg-orange-600 text-white flex items-center justify-center hover:bg-orange-700 transition-colors"
                            >
                                <Plus className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="sticky bottom-0 bg-white border-t border-gray-200 p-4">
                    <button
                        onClick={handleAddToCart}
                        className="w-full bg-orange-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-orange-700 transition-colors flex items-center justify-between"
                    >
                        <span>Add {quantity} to Cart</span>
                        <span>{formatCurrency(totalPrice)}</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
