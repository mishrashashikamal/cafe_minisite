'use client';

import { useSelector } from 'react-redux';
import { formatCurrency } from '../../lib/utils/billCalculations';

export default function OrderSummary({ subtotal, discount, tax, serviceCharge, total, itemCount }) {
    const { details: cafeDetails } = useSelector((state) => state.cafe);

    const taxRate = cafeDetails?.paymentTax || 0;
    const serviceChargeRate = cafeDetails?.paymentServiceCharge || 0;

    return (
        <div className="bg-white rounded-lg shadow-md p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Bill Details</h3>

            <div className="space-y-3">
                <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Total food amount</span>
                    <span className="text-gray-900">{formatCurrency(subtotal)}</span>
                </div>

                {discount > 0 && (
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Discount</span>
                        <span className="text-green-600">-{formatCurrency(discount)}</span>
                    </div>
                )}

                {serviceChargeRate > 0 && (
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Service charge ({serviceChargeRate}%)</span>
                        <span className="text-gray-900">{formatCurrency(serviceCharge)}</span>
                    </div>
                )}

                {taxRate > 0 && (
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Taxes (GST) ({taxRate}%)</span>
                        <span className="text-gray-900">{formatCurrency(tax)}</span>
                    </div>
                )}

                <hr className="border-gray-200" />

                <div className="flex justify-between font-semibold">
                    <span className="text-gray-900">Grand Total</span>
                    <span className="text-gray-900">{formatCurrency(total)}</span>
                </div>
            </div>

            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-600 text-center">
                    <strong>Cancellation policy:</strong> Orders cannot be cancelled once the food preparation
                    has started. Please review your order carefully before placing it.
                </p>
            </div>
        </div>
    );
}
