'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { MenuIcon, ShoppingCart, Clock } from 'lucide-react';

export default function BottomNavigation() {
    const pathname = usePathname();
    const router = useRouter();
    const cartItems = useSelector((state) => state.cart.items);
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    const navigateWithQuery = (path) => {
        const currentSearch = window.location.search;
        router.push(path + currentSearch);
    };

    const navItems = [
        {
            id: 'menu',
            label: 'Menu',
            icon: MenuIcon,
            path: '/menu',
            active: pathname === '/menu',
        },
        // {
        //     id: 'cart',
        //     label: 'Cart',
        //     icon: ShoppingCart,
        //     path: '/cart',
        //     active: pathname === '/cart',
        //     badge: totalItems > 0 ? totalItems : null,
        // },
        {
            id: 'orders',
            label: 'Orders',
            icon: Clock,
            path: '/orders',
            active: pathname === '/orders',
        },
    ];

    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 z-40">
            <div className="flex justify-around items-center max-w-md mx-auto">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                        <button
                            key={item.id}
                            onClick={() => navigateWithQuery(item.path)}
                            className={`flex flex-col items-center space-y-1 py-2 px-3 rounded-lg transition-colors relative ${item.active
                                ? 'text-orange-600 bg-orange-50'
                                : 'text-gray-600 hover:text-gray-900'
                                }`}
                        >
                            <div className="relative">
                                <Icon className="w-6 h-6" />
                                {item.badge && (
                                    <span className="absolute -top-2 -right-2 bg-orange-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                                        {item.badge > 99 ? '99+' : item.badge}
                                    </span>
                                )}
                            </div>
                            <span className="text-xs font-medium">{item.label}</span>
                        </button>
                    );
                })}
            </div>
        </nav>
    );
}
