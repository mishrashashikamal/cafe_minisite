import { configureStore } from '@reduxjs/toolkit';
import cafeReducer from './slices/cafeSlice';
import menuReducer from './slices/menuSlice';
import cartReducer from './slices/cartSlice';
import orderReducer from './slices/orderSlice';
import authReducer from './slices/authSlice';

export const store = configureStore({
    reducer: {
        cafe: cafeReducer,
        menu: menuReducer,
        cart: cartReducer,
        order: orderReducer,
        auth: authReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: ['persist/PERSIST'],
            },
        }),
});

export const RootState = store.getState;
export const AppDispatch = store.dispatch;