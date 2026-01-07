'use client';

import { ArrowLeft } from 'lucide-react';
import { useRouter, usePathname } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { setFoodTypeFilter } from '../../lib/slices/menuSlice';
import Image from 'next/image';

export default function CafeHeader({ cafeDetails, loading }) {
    const dispatch = useDispatch();
    const router = useRouter();
    const pathname = usePathname();
    const { filters } = useSelector((state) => state.menu);

    const showBackButton = pathname === '/cart' || pathname === '/orders';
    const showVegToggle = pathname === '/menu';

    const handleVegToggle = () => {
        const newFilter = filters.foodType === 'veg' ? 'all' : 'veg';
        dispatch(setFoodTypeFilter(newFilter));
    };

    const handleBackClick = () => {
        if (pathname === '/cart') {
            router.push('/menu' + window.location.search);
        } else if (pathname === '/orders') {
            router.push('/menu' + window.location.search);
        }
    };


    

    if (loading) {
        return (
            <header className="bg-white shadow-md px-4 py-4">
                <div className="flex items-center justify-between">
                    <div className="w-8 h-8 bg-gray-200 rounded animate-pulse"></div>
                    <div className="w-32 h-6 bg-gray-200 rounded animate-pulse"></div>
                    <div className="w-8"></div>
                </div>
            </header>
        );
    }

    return (
        <header className="bg-white shadow-md px-4 py-4 sticky top-0 z-50">
            <div className="flex items-center justify-between">
                {showBackButton && (
                    <button
                        onClick={handleBackClick}
                        className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5 text-gray-700" />
                    </button>
                    )}

                <div className="flex items-center space-x-3">
                    {cafeDetails?.logo && cafeDetails.logo !== null && cafeDetails.logo.url && (
                        <div className="w-8 h-8 relative overflow-hidden rounded-full">
                            <Image
                                src={cafeDetails.logo.url.startsWith('http') ? cafeDetails.logo.url : `/images/${cafeDetails.logo.url}`}
                                alt={`${cafeDetails.name} logo`}
                                fill
                                className="object-cover"
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                }}
                            />
                        </div>
                    )}
                    <h1 className="text-lg font-semibold text-gray-900 truncate">
                        {cafeDetails?.name || 'Loading...'}
                    </h1>
                </div>

                {showVegToggle && (
                    <div className="flex items-center space-x-2">
                       
                        <button
                            onClick={handleVegToggle}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 ${filters.foodType === 'veg'
                                ? 'bg-green-600'
                                : 'bg-gray-200'
                                }`}
                        >
                            <span
                                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${filters.foodType === 'veg' ? 'translate-x-6' : 'translate-x-1'
                                    }`}
                            />
                        </button> 
                        <span className="text-xs text-gray-600">Veg Only</span>
                    </div>
                )}
            </div>
        </header>
    );
}
