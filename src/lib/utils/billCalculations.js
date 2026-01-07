/**
 * Calculate bill breakdown with tax and service charge
 * Order: Subtotal → Service Charge → Tax → Total
 * 
 * @param {number} subtotal - The subtotal amount
 * @param {number} taxRate - Tax rate as percentage (e.g., 5 for 5%)
 * @param {number} serviceChargeRate - Service charge rate as percentage (e.g., 100 for 100%)
 * @param {number} discount - Discount amount (optional, defaults to 0)
 * @returns {object} Bill breakdown object
 */
export const calculateBillBreakdown = (subtotal, taxRate = 0, serviceChargeRate = 0, discount = 0) => {
    // Apply discount to subtotal
    const discountedSubtotal = Math.max(0, subtotal - discount)

    // Calculate service charge (applied to discounted subtotal)
    const serviceCharge = (discountedSubtotal * serviceChargeRate) / 100

    // Calculate tax (applied to discounted subtotal + service charge)
    const taxAmount = ((discountedSubtotal + serviceCharge) * taxRate) / 100

    // Calculate total
    const total = discountedSubtotal + serviceCharge + taxAmount

    return {
        subtotal: parseFloat(subtotal.toFixed(2)),
        discount: parseFloat(discount.toFixed(2)),
        discountedSubtotal: parseFloat(discountedSubtotal.toFixed(2)),
        serviceCharge: parseFloat(serviceCharge.toFixed(2)),
        taxAmount: parseFloat(taxAmount.toFixed(2)),
        total: parseFloat(total.toFixed(2)),
        hasServiceCharge: serviceChargeRate > 0,
        hasTax: taxRate > 0,
        hasDiscount: discount > 0
    }
}

/**
 * Format currency amount
 * 
 * @param {number} amount - Amount to format
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (amount) => {
    return `₹${amount.toFixed(2)}`
}
