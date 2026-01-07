'use client';

import Image from 'next/image';
import { Gift } from 'lucide-react';

export default function OfferBanner({ offer }) {
  if (!offer || !offer.offer) return null;
  console.log('Offer data:', offer);
  console.log('Offer percentage:', offer.offer);
  console.log('Offer image:', offer.offerImage);

  return (
    <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-lg p-4 text-white shadow-md">
      <div className="flex items-center space-x-3">
        <div className="flex-shrink-0">
          <Gift className="w-8 h-8" />
        </div>

        <div className="flex-1">
          <h3 className="text-lg font-bold mb-1">
            {isNaN(offer.offer) ? 'Special' : `${offer.offer}%`} OFF
          </h3>
          <p className="text-sm opacity-90">
            {offer.offerDescription || `Get ${isNaN(offer.offer) ? 'special' : offer.offer + '%'} off on your order!`}
          </p>
        </div>

        {offer.offerImage && offer.offerImage !== null && offer.offerImage && (
          <div className="flex-shrink-0">
            <div className="w-16 h-16 relative overflow-hidden rounded-lg bg-white/20">
              <Image
                src={offer.offerImage.startsWith('http') ? offer.offerImage : `/images/${offer.offerImage}`}
                alt="Offer"
                fill
                className="object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
