'use client';

import { useEffect, Suspense } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams, usePathname } from 'next/navigation';
import { ReduxProvider } from '../../lib/providers';
import { fetchCafeDetails } from '../../lib/slices/cafeSlice';
import { setSessionData } from '../../lib/slices/authSlice';
import CafeHeader from '../../components/cafe-website/CafeHeader';
import BottomNavigation from '../../components/cafe-website/BottomNavigation';

// Function to extract percentage number from offer text
const extractOfferPercentage = (offerText) => {
    if (!offerText) return null;

    // Try to find a number followed by % in the text
    const match = offerText.match(/(\d+)%/);
    if (match) {
        return parseInt(match[1]);
    }

    // If no % found, try to extract any number
    const numberMatch = offerText.match(/(\d+)/);
    if (numberMatch) {
        return parseInt(numberMatch[1]);
    }

    // If still no number found, try parseInt as fallback
    const parsed = parseInt(offerText);
    return isNaN(parsed) ? null : parsed;
};

function CafeWebsiteContent({ children }) {
    const dispatch = useDispatch();
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const { details: cafeDetails, loading } = useSelector((state) => state.cafe);

    const cafeId = searchParams.get('cafeId');
    const table = searchParams.get('table');
    const userId = searchParams.get('userId');
    const offer = searchParams.get('offer');
    const offerDescription = searchParams.get('offerDescription');
    const offerImage = searchParams.get('offerImage');

    useEffect(() => {
        if (cafeId) {
            dispatch(fetchCafeDetails(cafeId));
            dispatch(setSessionData({
                cafeId,
                table,
                userId,
                offers: offer ? {
                    offer: extractOfferPercentage(offer),
                    offerDescription,
                    offerImage,
                } : null,
            }));
        }
    }, [cafeId, table, userId, offer, offerDescription, offerImage, dispatch]);

    const showBottomNav = pathname !== '/login';

    return (
        <div className="min-h-screen bg-gray-50 container max-w-lg border-2 border-gray-200 mx-auto">
            <CafeHeader cafeDetails={cafeDetails} loading={loading} />

            <main className={`${showBottomNav ? 'pb-20' : 'pb-4'} `}>
                {children}
            </main>

            {showBottomNav && <BottomNavigation />}
        </div>
    );
}

function CafeWebsiteLayoutLoading() {
    return (
        <div className="min-h-screen bg-gray-50 container max-w-lg border-2 border-gray-200 mx-auto">
            <div className="bg-white shadow-md px-4 py-4 sticky top-0 z-50">
                <div className="flex items-center justify-between">
                    <div className="w-9"></div>
                    <div className="w-32 h-6 bg-gray-200 rounded animate-pulse"></div>
                    <div className="w-9"></div>
                </div>
            </div>

            <main className="pb-20">
                <div className="px-4 py-6">
                    <div className="w-full h-64 bg-gray-200 rounded animate-pulse"></div>
                </div>
            </main>
        </div>
    );
}

export default function CafeWebsiteLayout({ children }) {
    return (
        <ReduxProvider>
            <Suspense fallback={<CafeWebsiteLayoutLoading />}>
                <CafeWebsiteContent>{children}</CafeWebsiteContent>
            </Suspense>
        </ReduxProvider>
    );
}
