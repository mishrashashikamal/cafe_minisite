'use client';

import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useSelector } from 'react-redux';

const FloatingCartButton = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { items } = useSelector((state) => state.cart);

    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

    const handleViewCart = () => {
        const currentSearch = window.location.search;
        router.push('/cart' + currentSearch);
    };

    if (totalItems === 0) return null;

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
            onClick={handleViewCart}
            className="fixed bottom-24 w-[75vw]  justify-between left-4 z-40 bg-orange-600 hover:bg-orange-700 text-white px-4 py-4 rounded-full shadow-lg flex items-center gap-2 font-medium transition-colors"
        >
            <span>{totalItems} Item{totalItems > 1 ? 's' : ''} added</span>
            <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" />
                <span >view cart </span>
            </div>
        </motion.button>
    );
};

export default FloatingCartButton;
