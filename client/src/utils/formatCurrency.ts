// Currency formatting utility for StoreHub
// All prices are in Egyptian Pounds (EGP)

/**
 * Format number as EGP currency
 * Example: 12500 -> "12,500 EGP"
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-EG', {
    style: 'currency',
    currency: 'EGP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Format number with thousand separators
 * Example: 12500 -> "12,500"
 */
export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('en-EG').format(num);
};

/**
 * Parse currency string to number
 * Example: "12,500 EGP" -> 12500
 */
export const parseCurrency = (currencyStr: string): number => {
  return parseInt(currencyStr.replace(/[^\d]/g, ''), 10);
};
