'use client';

import { Clock, Calendar } from 'lucide-react';
import { formatCurrency } from '../../lib/utils/billCalculations';

const getStatusColor = (status) => {
    switch (status) {
        case 'pending':
            return 'bg-yellow-100 text-yellow-800';
        case 'confirmed':
            return 'bg-blue-100 text-blue-800';
        case 'preparing':
            return 'bg-orange-100 text-orange-800';
        case 'ready':
            return 'bg-green-100 text-green-800';
        case 'delivered':
            return 'bg-gray-100 text-gray-800';
        case 'cancelled':
            return 'bg-red-100 text-red-800';
        default:
            return 'bg-gray-100 text-gray-800';
    }
};

const getPaymentStatusColor = (status) => {
    switch (status) {
        case 'pending':
            return 'text-yellow-600';
        case 'paid':
            return 'text-green-600';
        case 'failed':
            return 'text-red-600';
        default:
            return 'text-gray-600';
    }
};

const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });
};

const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
    });
};

export default function OrderCard({ order }) {
    return (
        <div className="bg-white rounded-lg shadow-md p-4">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                        Order #{order.orderNumber}
                    </h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <div className="flex items-center space-x-1">
                            <Calendar className="w-4 h-4" />
                            <span>{formatDate(order.createdAt)}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>{formatTime(order.createdAt)}</span>
                        </div>
                    </div>
                </div>

                <div className="text-right">
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                </div>
            </div>

            <div className="space-y-2 mb-4">
                {order.items.slice(0, 3).map((item, index) => (
                    <div key={index} className="flex justify-between items-center text-sm">
                        <div className="flex-1">
                            <span className="text-gray-900">{item.name}</span>
                            <span className="text-gray-500 ml-2">× {item.quantity}</span>
                            {item.specialInstructions && (
                                <div className="text-xs text-gray-500 mt-1">
                                    Note: {item.specialInstructions}
                                </div>
                            )}
                        </div>
                        <span className="text-gray-900 font-medium">{formatCurrency(item.totalAmount)}</span>
                    </div>
                ))}

                {order.items.length > 3 && (
                    <div className="text-sm text-gray-500">
                        +{order.items.length - 3} more items
                    </div>
                )}
            </div>

            {order.notes && (
                <div className="mb-4 p-2 bg-gray-50 rounded text-sm">
                    <span className="font-medium text-gray-700">Notes:</span>
                    <span className="text-gray-600 ml-1">{order.notes}</span>
                </div>
            )}

            <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                <div className="text-sm">
                    <div className="text-gray-600">
                        Payment: <span className={`font-medium ${getPaymentStatusColor(order.paymentStatus)}`}>
                            {order.paymentStatus.charAt(0).toUpperCase() + order.paymentStatus.slice(1)}
                        </span>
                    </div>
                    {order.tableNumber && (
                        <div className="text-gray-600">
                            Table: <span className="font-medium">{order.tableNumber}</span>
                        </div>
                    )}
                </div>

                <div className="text-right">
                    <div className="text-lg font-bold text-gray-900">{formatCurrency(order.total)}</div>
                    <div className="text-xs text-gray-500">
                        {order.items.reduce((sum, item) => sum + item.quantity, 0)} items
                    </div>
                </div>
            </div>
        </div>
    );
}
