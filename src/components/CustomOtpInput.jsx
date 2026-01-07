'use client';

import React, { useRef, useEffect, useState } from 'react';

const CustomOtpInput = ({
    OTPLength = 6,
    value = '',
    onChange,
    otpType = 'number',
    disabled = false,
    autoFocus = false,
    className = '',
    placeholder = ''
}) => {
    const inputRefs = useRef([]);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (mounted && autoFocus && inputRefs.current[0]) {
            inputRefs.current[0].focus();
        }
    }, [mounted, autoFocus]);

    const handleChange = (index, inputValue) => {
        if (otpType === 'number' && !/^\d*$/.test(inputValue)) {
            return;
        }

        const newOtp = value.split('');
        newOtp[index] = inputValue;
        const finalOtp = newOtp.join('');
        onChange(finalOtp);

        if (inputValue && index < OTPLength - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace') {
            if (value[index] === '') {
                if (index > 0) {
                    inputRefs.current[index - 1]?.focus();
                }
            } else {
                const newOtp = value.split('');
                newOtp[index] = '';
                onChange(newOtp.join(''));
            }
        } else if (e.key === 'ArrowLeft' && index > 0) {
            inputRefs.current[index - 1]?.focus();
        } else if (e.key === 'ArrowRight' && index < OTPLength - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData('text/plain').slice(0, OTPLength);
        if (otpType === 'number' && !/^\d*$/.test(pastedData)) {
            return;
        }
        onChange(pastedData);

        if (pastedData.length === OTPLength) {
            inputRefs.current[OTPLength - 1]?.focus();
        } else if (pastedData.length > 0) {
            inputRefs.current[pastedData.length]?.focus();
        }
    };

    if (!mounted) {
        return (
            <div className={`flex gap-2 justify-center ${className}`}>
                {Array.from({ length: OTPLength }, (_, index) => (
                    <div
                        key={index}
                        className="w-12 h-12 border-2 border-gray-300 rounded-lg bg-gray-100"
                    />
                ))}
            </div>
        );
    }

    return (
        <div className={`flex gap-2 justify-center ${className}`}>
            {Array.from({ length: OTPLength }, (_, index) => (
                <input
                    key={index}
                    ref={(el) => (inputRefs.current[index] = el)}
                    type={otpType === 'number' ? 'tel' : 'text'}
                    maxLength={1}
                    value={value[index] || ''}
                    onChange={(e) => handleChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={handlePaste}
                    disabled={disabled}
                    className="w-12 h-12 text-center text-lg font-semibold border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-colors"
                    placeholder={placeholder && placeholder[index] ? placeholder[index] : ''}
                />
            ))}
        </div>
    );
};

export default CustomOtpInput;
