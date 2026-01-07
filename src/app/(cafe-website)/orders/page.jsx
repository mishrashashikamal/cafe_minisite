'use client';

import { useEffect, useState, Suspense } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'next/navigation';
import { fetchOrders } from '../../../lib/slices/orderSlice';
import OrderCard from '../../../components/cafe-website/OrderCard';
import { Clock, RefreshCw } from 'lucide-react';

function OrdersPageContent() {
    const dispatch = useDispatch();
    const searchParams = useSearchParams();

    const { orders, pagination, loading, error } = useSelector((state) => state.order);
    const [currentPage, setCurrentPage] = useState(1);

    const cafeId = searchParams.get('cafeId');

    useEffect(() => {
        if (cafeId) {
            dispatch(fetchOrders({ cafeId, page: currentPage, limit: 10 }));
        }
    }, [cafeId, currentPage, dispatch]);

    const handleRefresh = () => {
        if (cafeId) {
            dispatch(fetchOrders({ cafeId, page: currentPage, limit: 10 }));
        }
    };

    const handlePageChange = (newPage) => {
        setCurrentPage(newPage);
    };

    if (loading && orders.length === 0) {
        return (
            <div className="px-4 py-6">
                <div className="flex items-center justify-between mb-6">
                    <h1 className="text-2xl font-bold text-gray-900">My Orders</h1>
                    <div className="w-8 h-8 bg-gray-200 rounded animate-pulse"></div>
                </div>

                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="bg-white rounded-lg shadow-md p-4 animate-pulse">
                            <div className="flex justify-between items-start mb-4">
                                <div className="space-y-2">
                                    <div className="w-32 h-4 bg-gray-200 rounded"></div>
                                    <div className="w-24 h-3 bg-gray-200 rounded"></div>
                                </div>
                                <div className="w-16 h-6 bg-gray-200 rounded"></div>
                            </div>

                            <div className="space-y-2">
                                <div className="w-full h-3 bg-gray-200 rounded"></div>
                                <div className="w-3/4 h-3 bg-gray-200 rounded"></div>
                            </div>

                            <div className="flex justify-between items-center mt-4">
                                <div className="w-20 h-4 bg-gray-200 rounded"></div>
                                <div className="w-16 h-4 bg-gray-200 rounded"></div>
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
                    <h2 className="text-xl font-semibold text-gray-900 mb-2">Unable to load orders</h2>
                    <p className="text-gray-600 mb-4">{error}</p>
                    <button
                        onClick={handleRefresh}
                        className="bg-orange-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-orange-700 transition-colors"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    if (orders.length === 0 && !loading) {
        return (
            <div className="flex items-center justify-center min-h-64 px-4">
                <div className="text-center">
                    <Clock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">No orders yet</h1>
                    <p className="text-gray-600">
                        Your order history will appear here once you place your first order.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="px-4 py-6 pb-24">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-gray-900">My Orders</h1>
                <button
                    onClick={handleRefresh}
                    disabled={loading}
                    className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors disabled:opacity-50"
                >
                    <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
                </button>
            </div>

            <div className="space-y-4">
                {orders.map((order) => (
                    <OrderCard key={order._id} order={order} />
                ))}
            </div>

            {pagination.totalPages > 1 && (
                <div className="mt-8 flex justify-center space-x-2">
                    <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={!pagination.hasPrevPage || loading}
                        className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Previous
                    </button>

                    <span className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-50 border border-gray-300 rounded-lg">
                        Page {pagination.currentPage} of {pagination.totalPages}
                    </span>

                    <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={!pagination.hasNextPage || loading}
                        className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Next
                    </button>
                </div>
            )}

            {pagination.totalOrders > 0 && (
                <div className="mt-4 text-center text-sm text-gray-500">
                    Showing {orders.length} of {pagination.totalOrders} orders
                </div>
            )}
        </div>
    );
}

function OrdersPageLoading() {
    return (
        <div className="px-4 py-6 pb-24">
            <div className="flex items-center justify-between mb-6">
                <div className="w-32 h-8 bg-gray-200 rounded animate-pulse"></div>
                <div className="w-8 h-8 bg-gray-200 rounded animate-pulse"></div>
            </div>

            <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-white rounded-lg shadow-md p-4 animate-pulse">
                        <div className="flex justify-between items-start mb-4">
                            <div className="space-y-2">
                                <div className="w-32 h-4 bg-gray-200 rounded"></div>
                                <div className="w-24 h-3 bg-gray-200 rounded"></div>
                            </div>
                            <div className="w-16 h-6 bg-gray-200 rounded"></div>
                        </div>

                        <div className="space-y-2">
                            <div className="w-full h-3 bg-gray-200 rounded"></div>
                            <div className="w-3/4 h-3 bg-gray-200 rounded"></div>
                        </div>

                        <div className="flex justify-between items-center mt-4">
                            <div className="w-20 h-4 bg-gray-200 rounded"></div>
                            <div className="w-16 h-4 bg-gray-200 rounded"></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function OrdersPage() {
    return (
        <Suspense fallback={<OrdersPageLoading />}>
            <OrdersPageContent />
        </Suspense>
    );
}
