import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authApi } from '../api';

export const sendOtp = createAsyncThunk(
    'auth/sendOtp',
    async (userData, { rejectWithValue }) => {
        try {
            const response = await authApi.sendOtp(userData);
            return { message: response.message, userData };
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const verifyOtp = createAsyncThunk(
    'auth/verifyOtp',
    async ({ otpData, cafeId, table }, { rejectWithValue }) => {
        try {
            const response = await authApi.verifyOtp(otpData, cafeId, table);
            return response;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        user: null,
        isAuthenticated: false,
        otpSent: false,
        loading: false,
        error: null,
        redirectUrl: null,
        sessionData: {
            cafeId: null,
            table: null,
            userId: null,
            offers: null,
        },
    },
    reducers: {
        clearAuthError: (state) => {
            state.error = null;
        },
        setSessionData: (state, action) => {
            state.sessionData = { ...state.sessionData, ...action.payload };
        },
        logout: (state) => {
            state.user = null;
            state.isAuthenticated = false;
            state.otpSent = false;
            state.redirectUrl = null;
            state.sessionData = {
                cafeId: null,
                table: null,
                userId: null,
                offers: null,
            };
        },
        resetOtpState: (state) => {
            state.otpSent = false;
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // Send OTP
            .addCase(sendOtp.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(sendOtp.fulfilled, (state, action) => {
                state.loading = false;
                state.otpSent = true;
                state.user = action.payload.userData;
            })
            .addCase(sendOtp.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.otpSent = false;
            })

            // Verify OTP
            .addCase(verifyOtp.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(verifyOtp.fulfilled, (state, action) => {
                state.loading = false;
                state.isAuthenticated = true;
                state.redirectUrl = action.payload.redirect;
            })
            .addCase(verifyOtp.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const { clearAuthError, setSessionData, logout, resetOtpState } = authSlice.actions;
export default authSlice.reducer;
