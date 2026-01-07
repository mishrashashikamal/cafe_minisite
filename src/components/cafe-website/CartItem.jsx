'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Plus, Minus, Edit3, Trash2 } from 'lucide-react';
import { formatCurrency } from '../../lib/utils/billCalculations';

const VegNonVegIcon = ({ type }) => {
    const isVeg = type === 'veg';
    return (
        <div className={`w-4 h-4 border-2 ${isVeg ? 'border-green-600' : 'border-red-600'} flex items-center justify-center`}>
            <div className={`w-2 h-2 rounded-full ${isVeg ? 'bg-green-600' : 'bg-red-600'}`}></div>
        </div>
    );
};

export default function CartItem({ item, onUpdateQuantity, onRemove, onUpdateInstructions }) {
    const [showInstructions, setShowInstructions] = useState(false);
    const [instructions, setInstructions] = useState(item.specialInstructions || '');

    const handleQuantityChange = (newQuantity) => {
        if (newQuantity <= 0) {
            onRemove(item.menuId, item.variationId);
        } else {
            onUpdateQuantity(item.menuId, item.variationId, newQuantity);
        }
    };

    const handleInstructionsSubmit = () => {
        onUpdateInstructions(item.menuId, item.variationId, instructions);
        setShowInstructions(false);
    };

    return (
        <div className="bg-white rounded-lg shadow-md p-4">
            <div className="flex space-x-4">
                {/* <div className="w-16 h-16 relative overflow-hidden rounded-lg bg-gray-100 flex-shrink-0">
                    <Image
                        src={item.image || '/images/default-food.png'}
                        alt={item.name}
                        fill
                        className="object-cover"
                        onError={(e) => {
                            e.target.src = '/images/default-food.png';
                        }}
                    />
                </div> */}

                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                                <VegNonVegIcon type={item.type} />
                            </div>

                            <h4 className="font-semibold text-gray-900 text-sm mb-1">
                                {item.name}
                            </h4>

                            <div className="flex items-center space-x-2 mb-2">
                                <span className="font-bold text-gray-900">{formatCurrency(item.price)}</span>
                            </div>
                        </div>

                        <button
                            onClick={() => onRemove(item.menuId, item.variationId)}
                            className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                        >
                            <Trash2 className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <button
                                onClick={() => handleQuantityChange(item.quantity - 1)}
                                className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center hover:bg-orange-200 transition-colors"
                            >
                                <Minus className="w-4 h-4" />
                            </button>

                            <span className="font-semibold text-gray-900 min-w-[24px] text-center">
                                {item.quantity}
                            </span>

                            <button
                                onClick={() => handleQuantityChange(item.quantity + 1)}
                                className="w-8 h-8 rounded-full bg-orange-600 text-white flex items-center justify-center hover:bg-orange-700 transition-colors"
                            >
                                <Plus className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="text-right">
                            <div className="font-bold text-gray-900">{formatCurrency(item.totalAmount)}</div>
                            <button
                                onClick={() => setShowInstructions(!showInstructions)}
                                className="text-orange-600 text-xs flex items-center space-x-1 hover:text-orange-700 transition-colors"
                            >
                                <Edit3 className="w-3 h-3" />
                                <span>{item.specialInstructions ? 'Edit' : 'Add'} instructions</span>
                            </button>
                        </div>
                    </div>

                    {item.specialInstructions && !showInstructions && (
                        <div className="mt-2 p-2 bg-gray-50 rounded text-xs text-gray-600">
                            <strong>Instructions:</strong> {item.specialInstructions}
                        </div>
                    )}

                    {showInstructions && (
                        <div className="mt-3 space-y-2">
                            <textarea
                                value={instructions}
                                onChange={(e) => setInstructions(e.target.value)}
                                placeholder="Any special requests? (e.g., extra spicy, no onions)"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 resize-none text-sm"
                                rows={2}
                                maxLength={100}
                            />
                            <div className="flex justify-between items-center">
                                <span className="text-xs text-gray-500">{instructions.length}/100</span>
                                <div className="space-x-2">
                                    <button
                                        onClick={() => setShowInstructions(false)}
                                        className="text-gray-500 text-xs hover:text-gray-700 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleInstructionsSubmit}
                                        className="bg-orange-600 text-white text-xs px-3 py-1 rounded hover:bg-orange-700 transition-colors"
                                    >
                                        Save
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
