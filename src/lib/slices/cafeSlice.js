import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { cafeApi } from '../api';

export const fetchCafeDetails = createAsyncThunk(
    'cafe/fetchCafeDetails',
    async (cafeId, { rejectWithValue }) => {
        try {
            const response = await cafeApi.getCafeDetails(cafeId);
            return response.cafe;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const cafeSlice = createSlice({
    name: 'cafe',
    initialState: {
        details: null,
        loading: false,
        error: null,
    },
    reducers: {
        clearCafeError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchCafeDetails.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchCafeDetails.fulfilled, (state, action) => {
                state.loading = false;
                state.details = action.payload;
            })
            .addCase(fetchCafeDetails.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const { clearCafeError } = cafeSlice.actions;
export default cafeSlice.reducer;
