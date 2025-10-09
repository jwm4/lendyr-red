/**
 * Format a number as USD currency
 *
 * @param {number} amount - Dollar amount to format
 * @returns {string} Formatted currency string (e.g., "$1,234.56")
 *
 * @example
 * formatCurrency(2543.67);  // Returns "$2,543.67"
 * formatCurrency(0);         // Returns "$0.00"
 * formatCurrency(1234567.89); // Returns "$1,234,567.89"
 */
export function formatCurrency(amount) {
  if (typeof amount !== 'number' || Number.isNaN(amount)) {
    return '$0.00';
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export default formatCurrency;
