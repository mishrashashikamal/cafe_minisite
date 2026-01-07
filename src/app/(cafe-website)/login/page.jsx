'use client';

import { useState, useEffect, Suspense } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter, useSearchParams } from 'next/navigation';
import { sendOtp, verifyOtp, clearAuthError, resetOtpState } from '../../../lib/slices/authSlice';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';

function LoginPageContent() {
    const dispatch = useDispatch();
    const router = useRouter();
    const searchParams = useSearchParams();
    const { otpSent, loading, error, redirectUrl } = useSelector((state) => state.auth);

    const cafeId = searchParams.get('cafeId');
    const table = searchParams.get('table');

    const [formData, setFormData] = useState({
        phone: '',
        name: '',
        foodPreference: 'veg',
        local: true,
    });
    const [otp, setOtp] = useState('');
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (redirectUrl) {
            router.push(redirectUrl);
        }
    }, [redirectUrl, router]);

    useEffect(() => {
        return () => {
            dispatch(resetOtpState());
            dispatch(clearAuthError());
        };
    }, [dispatch]);

    const validateForm = () => {
        const newErrors = {};

        if (!formData.phone || formData.phone.length < 10) {
            newErrors.phone = 'Please enter a valid phone number';
        }

        if (!formData.name.trim() || formData.name.length < 2) {
            newErrors.name = 'Name must be at least 2 characters long';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSendOtp = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        dispatch(clearAuthError());
        dispatch(sendOtp({
            phone: `+${formData.phone}`,
            name: formData.name.trim(),
            foodPreference: formData.foodPreference,
            local: formData.local,
        }));
    };

    const handleVerifyOtp = async (e) => {
        e.preventDefault();

        if (!otp || otp.length < 4) {
            setErrors({ otp: 'Please enter a valid OTP' });
            return;
        }

        dispatch(clearAuthError());
        dispatch(verifyOtp({
            otpData: {
                phone: `+${formData.phone}`,
                otp: otp,
            },
            cafeId,
            table,
        }));
    };

    const handleResendOtp = () => {
        dispatch(resetOtpState());
        setOtp('');
        setErrors({});
    };

    if (!cafeId || !table) {
        return (
            <div className="px-4 py-6 pb-24">
                <div className="bg-white rounded-lg shadow-md p-6 text-center">
                    <h2 className="text-xl font-semibold text-gray-900 mb-2">Invalid QR Code</h2>
                    <p className="text-gray-600">Please scan a valid QR code from the table.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="px-4 py-6 pb-24">
            <div className="bg-white rounded-lg shadow-md p-6">
                <div className="text-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome!</h1>
                    <p className="text-gray-600">
                        {otpSent ? 'Enter the OTP sent to your phone' : 'Please enter your details to continue'}
                    </p>
                </div>

                {error && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-red-600 text-sm">{error}</p>
                    </div>
                )}

                {!otpSent ? (
                    <form onSubmit={handleSendOtp} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Phone Number
                            </label>
                            <PhoneInput
                                country="in"
                                value={formData.phone}
                                onChange={(phone) => setFormData({ ...formData, phone })}
                                inputClass="w-full"
                                containerClass="phone-input-container"
                                buttonClass="phone-input-button"
                            />
                            {errors.phone && (
                                <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Full Name
                            </label>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                                placeholder="Enter your full name"
                            />
                            {errors.name && (
                                <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Food Preference
                            </label>
                            <select
                                value={formData.foodPreference}
                                onChange={(e) => setFormData({ ...formData, foodPreference: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                            >
                                <option value="veg">Vegetarian</option>
                                <option value="non-veg">Non-Vegetarian</option>
                                <option value="both">Both</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Are you local?
                            </label>
                            <div className="flex space-x-4">
                                <label className="flex items-center">
                                    <input
                                        type="radio"
                                        name="local"
                                        checked={formData.local === true}
                                        onChange={() => setFormData({ ...formData, local: true })}
                                        className="mr-2 text-orange-600 focus:ring-orange-500"
                                    />
                                    Yes, I'm local
                                </label>
                                <label className="flex items-center">
                                    <input
                                        type="radio"
                                        name="local"
                                        checked={formData.local === false}
                                        onChange={() => setFormData({ ...formData, local: false })}
                                        className="mr-2 text-orange-600 focus:ring-orange-500"
                                    />
                                    No, I'm visiting
                                </label>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-orange-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            {loading ? 'Sending OTP...' : 'Send OTP'}
                        </button>
                    </form>
                ) : (
                    <form onSubmit={handleVerifyOtp} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Enter OTP
                            </label>
                            <input
                                type="text"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-center text-lg tracking-widest"
                                placeholder="Enter 4-6 digit OTP"
                                maxLength={6}
                            />
                            {errors.otp && (
                                <p className="text-red-500 text-xs mt-1">{errors.otp}</p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-orange-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            {loading ? 'Verifying...' : 'Verify OTP'}
                        </button>

                        <button
                            type="button"
                            onClick={handleResendOtp}
                            className="w-full text-orange-600 py-2 px-4 rounded-lg font-medium hover:bg-orange-50 transition-colors"
                        >
                            Change Details / Resend OTP
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}

function LoginPageLoading() {
    return (
        <div className="px-4 py-6 pb-24">
            <div className="bg-white rounded-lg shadow-md p-6">
                <div className="text-center mb-6">
                    <div className="w-32 h-8 bg-gray-200 rounded animate-pulse mx-auto mb-2"></div>
                    <div className="w-48 h-4 bg-gray-200 rounded animate-pulse mx-auto"></div>
                </div>

                <div className="space-y-4">
                    <div className="w-full h-10 bg-gray-200 rounded animate-pulse"></div>
                    <div className="w-full h-10 bg-gray-200 rounded animate-pulse"></div>
                    <div className="w-full h-10 bg-gray-200 rounded animate-pulse"></div>
                    <div className="w-full h-10 bg-gray-200 rounded animate-pulse"></div>
                    <div className="w-full h-12 bg-gray-200 rounded animate-pulse"></div>
                </div>
            </div>
        </div>
    );
}

export default function LoginPage() {
    return (
        <Suspense fallback={<LoginPageLoading />}>
            <LoginPageContent />
        </Suspense>
    );
}
