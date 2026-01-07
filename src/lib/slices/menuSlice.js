import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { cafeApi } from '../api';

export const fetchMenu = createAsyncThunk(
    'menu/fetchMenu',
    async (cafeId, { rejectWithValue }) => {
        try {
            const response = await cafeApi.getCafeMenu(cafeId);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const menuSlice = createSlice({
    name: 'menu',
    initialState: {
        data: {},
        loading: false,
        error: null,
        filters: {
            foodType: 'all', // 'all', 'veg'
            selectedCategory: null, // null or category name
        },
    },
    reducers: {
        setFoodTypeFilter: (state, action) => {
            state.filters.foodType = action.payload;
        },
        setCategoryFilter: (state, action) => {
            state.filters.selectedCategory = action.payload;
        },
        clearMenuError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchMenu.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchMenu.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload;
            })
            .addCase(fetchMenu.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const { setFoodTypeFilter, setCategoryFilter, clearMenuError } = menuSlice.actions;
export default menuSlice.reducer;
