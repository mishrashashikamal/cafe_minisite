import { createSlice } from '@reduxjs/toolkit';
import { calculateBillBreakdown } from '../utils/billCalculations';

const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        items: [],
        subtotal: 0,
        discount: 0,
        tax: 0,
        serviceCharge: 0,
        total: 0,
    },
    reducers: {
        addToCart: (state, action) => {
            const { menuItem, variationId, quantity, specialInstructions } = action.payload;

            const existingItemIndex = state.items.findIndex(
                (item) =>
                    item.menuId === menuItem.id &&
                    item.variationId === variationId
            );

            if (existingItemIndex >= 0) {
                state.items[existingItemIndex].quantity += quantity;
                state.items[existingItemIndex].totalAmount =
                    state.items[existingItemIndex].quantity * state.items[existingItemIndex].price;
            } else {
                let price, name;

                if (variationId && menuItem.variations?.length > 0) {
                    const variation = menuItem.variations.find(v => v.id === variationId);
                    price = variation?.discountedPrice || variation?.price || 0;
                    name = variation?.variationName || menuItem.name;
                } else {
                    price = menuItem.discountedPrice || menuItem.price || 0;
                    name = menuItem.name;
                }

                state.items.push({
                    menuId: menuItem.id,
                    variationId: variationId || null,
                    name,
                    quantity,
                    price,
                    totalAmount: price * quantity,
                    specialInstructions: specialInstructions || '',
                    image: menuItem.image,
                    type: menuItem.type,
                });
            }

            cartSlice.caseReducers.calculateTotals(state);
        },

        removeFromCart: (state, action) => {
            const { menuId, variationId } = action.payload;
            state.items = state.items.filter(
                (item) => !(item.menuId === menuId && item.variationId === variationId)
            );
            cartSlice.caseReducers.calculateTotals(state);
        },

        updateQuantity: (state, action) => {
            const { menuId, variationId, quantity } = action.payload;
            const item = state.items.find(
                (item) => item.menuId === menuId && item.variationId === variationId
            );

            if (item) {
                if (quantity <= 0) {
                    state.items = state.items.filter(
                        (item) => !(item.menuId === menuId && item.variationId === variationId)
                    );
                } else {
                    item.quantity = quantity;
                    item.totalAmount = item.price * quantity;
                }
                cartSlice.caseReducers.calculateTotals(state);
            }
        },

        updateSpecialInstructions: (state, action) => {
            const { menuId, variationId, specialInstructions } = action.payload;
            const item = state.items.find(
                (item) => item.menuId === menuId && item.variationId === variationId
            );

            if (item) {
                item.specialInstructions = specialInstructions;
            }
        },

        setDiscount: (state, action) => {
            state.discount = action.payload;
            cartSlice.caseReducers.calculateTotals(state);
        },

        clearCart: (state) => {
            state.items = [];
            state.subtotal = 0;
            state.discount = 0;
            state.tax = 0;
            state.serviceCharge = 0;
            state.total = 0;
        },

        calculateTotals: (state) => {
            state.subtotal = state.items.reduce((sum, item) => sum + item.totalAmount, 0);
            state.tax = Math.round(state.subtotal * 0.05); // 5% tax as per backend
            state.total = state.subtotal - state.discount + state.tax;
        },

        calculateTotalsWithCafeDetails: (state, action) => {
            const cafeDetails = action.payload;
            const subtotal = state.items.reduce((sum, item) => sum + item.totalAmount, 0);

            // Use proper calculation logic
            const taxRate = cafeDetails.paymentTax || 0;
            const serviceChargeRate = cafeDetails.paymentServiceCharge || 0;
            const billBreakdown = calculateBillBreakdown(subtotal, taxRate, serviceChargeRate, state.discount);

            // Update state with calculated values
            state.subtotal = billBreakdown.subtotal;
            state.tax = billBreakdown.taxAmount;
            state.serviceCharge = billBreakdown.serviceCharge;
            state.total = billBreakdown.total;
        },
    },
});

export const {
    addToCart,
    removeFromCart,
    updateQuantity,
    updateSpecialInstructions,
    setDiscount,
    clearCart,
    calculateTotalsWithCafeDetails,
} = cartSlice.actions;

export default cartSlice.reducer;
