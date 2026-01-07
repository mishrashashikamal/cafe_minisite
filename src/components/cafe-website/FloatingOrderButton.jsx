'use client';

import { motion } from 'framer-motion';
import { CreditCard } from 'lucide-react';
import { useSelector } from 'react-redux';
import { formatCurrency } from '../../lib/utils/billCalculations';

const FloatingOrderButton = ({ onPlaceOrder, loading }) => {
    const { items, total } = useSelector((state) => state.cart);

    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

    if (items.length === 0) return null;

    return (
        <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{
                type: "spring",
                stiffness: 300,
                damping: 25,
                duration: 0.3
            }}
            onClick={onPlaceOrder}
            disabled={loading || items.length === 0}
            className="fixed bottom-20 right-4 left-4  justify-between     z-40 bg-orange-600 hover:bg-orange-700 text-white px-6 py-5 rounded-full shadow-lg flex items-center gap-3 font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
            <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                <span className="text-white text-sm" >Place Order</span>
            </div>

            <div className="text-xs opacity-90">{formatCurrency(total)} • {totalItems} items</div>
        </motion.button>
    );
};

export default FloatingOrderButton;
