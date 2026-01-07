import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { orderApi } from '../api';

export const createOrder = createAsyncThunk(
    'order/createOrder',
    async ({ cafeId, orderData }, { rejectWithValue }) => {
        try {
            const response = await orderApi.createOrder(cafeId, orderData);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const fetchOrders = createAsyncThunk(
    'order/fetchOrders',
    async ({ cafeId, page = 1, limit = 10 }, { rejectWithValue }) => {
        try {
            const response = await orderApi.getOrders(cafeId, { page, limit });
            return response;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const orderSlice = createSlice({
    name: 'order',
    initialState: {
        currentOrder: null,
        orders: [],
        pagination: {
            currentPage: 1,
            totalPages: 1,
            totalOrders: 0,
            hasNextPage: false,
            hasPrevPage: false,
        },
        loading: false,
        error: null,
        createOrderLoading: false,
        createOrderError: null,
    },
    reducers: {
        clearOrderError: (state) => {
            state.error = null;
            state.createOrderError = null;
        },
        clearCurrentOrder: (state) => {
            state.currentOrder = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // Create Order
            .addCase(createOrder.pending, (state) => {
                state.createOrderLoading = true;
                state.createOrderError = null;
            })
            .addCase(createOrder.fulfilled, (state, action) => {
                state.createOrderLoading = false;
                state.currentOrder = action.payload;
                // Add to orders list if it exists
                if (state.orders.length > 0) {
                    state.orders.unshift(action.payload);
                }
            })
            .addCase(createOrder.rejected, (state, action) => {
                state.createOrderLoading = false;
                state.createOrderError = action.payload;
            })

            // Fetch Orders
            .addCase(fetchOrders.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchOrders.fulfilled, (state, action) => {
                state.loading = false;
                state.orders = action.payload.orders;
                state.pagination = action.payload.pagination;
            })
            .addCase(fetchOrders.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const { clearOrderError, clearCurrentOrder } = orderSlice.actions;
export default orderSlice.reducer;
