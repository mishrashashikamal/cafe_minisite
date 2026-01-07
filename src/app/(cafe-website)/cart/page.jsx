'use client';

import { useState, Suspense, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter, useSearchParams } from 'next/navigation';
import { updateQuantity, removeFromCart, updateSpecialInstructions, clearCart, calculateTotalsWithCafeDetails } from '../../../lib/slices/cartSlice';
import { createOrder } from '../../../lib/slices/orderSlice';
import CartItem from '../../../components/cafe-website/CartItem';
import OrderSummary from '../../../components/cafe-website/OrderSummary';
import FloatingOrderButton from '../../../components/cafe-website/FloatingOrderButton';
import { Pen, ShoppingCart } from 'lucide-react';

function CartPageContent() {
    const dispatch = useDispatch();
    const router = useRouter();
    const searchParams = useSearchParams();

    const { items, subtotal, discount, tax, serviceCharge, total } = useSelector((state) => state.cart);
    const { createOrderLoading, createOrderError } = useSelector((state) => state.order);
    const { sessionData } = useSelector((state) => state.auth);
    const { details: cafeDetails } = useSelector((state) => state.cafe);

    const [notes, setNotes] = useState('');
    const [showOrderSuccess, setShowOrderSuccess] = useState(false);

    const cafeId = searchParams.get('cafeId');
    const tableNumber = searchParams.get('table');

    // Recalculate totals when cafe details are loaded
    useEffect(() => {
        if (cafeDetails && items.length > 0) {
            dispatch(calculateTotalsWithCafeDetails(cafeDetails));
        }
    }, [cafeDetails, dispatch, items.length]);

    const handleUpdateQuantity = (menuId, variationId, newQuantity) => {
        dispatch(updateQuantity({ menuId, variationId, quantity: newQuantity }));
    };

    const handleRemoveItem = (menuId, variationId) => {
        dispatch(removeFromCart({ menuId, variationId }));
    };

    const handleUpdateInstructions = (menuId, variationId, instructions) => {
        dispatch(updateSpecialInstructions({ menuId, variationId, specialInstructions: instructions }));
    };

    const [isInstructionsOpen, setIsInstructionsOpen] = useState(false);

    const handlePlaceOrder = async () => {
        if (items.length === 0) return;

        const orderData = {
            items: items.map(item => {
                const orderItem = {
                    menuId: item.menuId,
                    quantity: item.quantity,
                    specialInstructions: item.specialInstructions,
                };

                // Only include variationId if it exists and is not null
                if (item.variationId && item.variationId !== null) {
                    orderItem.variationId = item.variationId;
                }

                return orderItem;
            }),
            tableNumber,
            discount,
            notes,
        };

        try {
            const result = await dispatch(createOrder({ cafeId, orderData })).unwrap();
            dispatch(clearCart());
            setShowOrderSuccess(true);

            // Redirect to menu after 3 seconds
            setTimeout(() => {
                router.push('/menu' + window.location.search);
            }, 3000);
        } catch (error) {
            // Error is handled by Redux
        }
    };

    const navigateToMenu = () => {
        router.push('/menu' + window.location.search);
    };

    if (showOrderSuccess) {
        return (
            <div className="min-h-screen flex items-center justify-center px-4">
                <div className="text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Order Placed!</h1>
                    <p className="text-gray-600 mb-4">
                        Your order has been placed successfully and is now being prepared.
                        You'll receive updates once it's ready.
                    </p>
                    <button
                        onClick={navigateToMenu}
                        className="bg-orange-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-orange-700 transition-colors"
                    >
                        Continue Browsing
                    </button>
                </div>
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <div className="min-h-screen flex items-center justify-center px-4">
                <div className="text-center">
                    <ShoppingCart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h1>
                    <p className="text-gray-600 mb-6">
                        Add some delicious items from our menu to get started!
                    </p>
                    <button
                        onClick={navigateToMenu}
                        className="bg-orange-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-orange-700 transition-colors"
                    >
                        Browse Menu
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="px-4 py-6 pb-24">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900 mb-1">My Order</h1>
                <p className="text-gray-600">Table Number {tableNumber}</p>
            </div>

            {createOrderError && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-600 text-sm">{createOrderError}</p>
                </div>
            )}

            <div className="space-y-4 mb-6">
                {items.map((item) => (
                    <CartItem
                        key={`${item.menuId}-${item.variationId}`}
                        item={item}
                        onUpdateQuantity={handleUpdateQuantity}
                        onRemove={handleRemoveItem}
                        onUpdateInstructions={handleUpdateInstructions}
                    />
                ))}
            </div>

            <div className="mb-6">
                <label htmlFor="notes" className=" text-sm font-medium flex items-center gap-2 text-gray-700 mb-2" onClick={() => {
                    if (notes.length > 0) {
                        setIsInstructionsOpen(true);
                    }
                    else {
                        setIsInstructionsOpen(!isInstructionsOpen);
                    }
                }}>
                    Add more instructions <Pen className="w-4 h-4" />
                </label>
                {isInstructionsOpen && (
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                        <textarea
                            id="notes"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Orders cannot be cancelled once the food preparation has started. Please review your order carefully before placing it."
                            className="w-full bg-transparent border-none resize-none focus:outline-none text-sm text-gray-600"
                            rows={3}
                            maxLength={200}
                        />
                        <div className="text-right text-xs text-gray-500 mt-1">
                            {notes.length}/200
                        </div>
                    </div>
                )}
            </div>

            <OrderSummary
                subtotal={subtotal}
                discount={discount}
                tax={tax}
                serviceCharge={serviceCharge}
                total={total}
                itemCount={items.length}
            />

            <FloatingOrderButton
                onPlaceOrder={handlePlaceOrder}
                loading={createOrderLoading}
            />
        </div>
    );
}

function CartPageLoading() {
    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Loading cart...</p>
            </div>
        </div>
    );
}

export default function CartPage() {
    return (
        <Suspense fallback={<CartPageLoading />}>
            <CartPageContent />
        </Suspense>
    );
}
