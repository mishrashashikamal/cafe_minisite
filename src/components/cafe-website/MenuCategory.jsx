'use client';

import MenuItemCard from './MenuItemCard';

export default function MenuCategory({ categoryName, subCategories, onItemClick, onAddToCart }) {
    return (
        <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-900">{categoryName}</h2>

            {Object.entries(subCategories).map(([subCategory, items]) => (
                <div key={subCategory} className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-800">{subCategory}</h3>

                    <div className="space-y-4">
                        {items.map((item) => (
                            <MenuItemCard
                                key={item.id}
                                item={item}
                                onClick={() => onItemClick(item)}
                                onAddToCart={onAddToCart}
                            />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}
