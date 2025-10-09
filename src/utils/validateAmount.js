/**
 * Validate if a value is a valid positive monetary amount
 *
 * @param {any} value - Value to validate
 * @returns {boolean} True if valid positive number with max 2 decimals
 *
 * Rules:
 * - Must be a number or numeric string
 * - Must be greater than 0
 * - Must have maximum 2 decimal places
 *
 * @example
 * validateAmount(250.00);    // true
 * validateAmount("100.50");  // true
 * validateAmount(0);         // false
 * validateAmount(-50);       // false
 * validateAmount("abc");     // false
 * validateAmount(10.123);    // false (3 decimals)
 */
export function validateAmount(value) {
  // Convert to number if string
  const numValue = typeof value === 'string' ? parseFloat(value) : value;

  // Check if it's a valid number
  if (typeof numValue !== 'number' || Number.isNaN(numValue)) {
    return false;
  }

  // Must be positive
  if (numValue <= 0) {
    return false;
  }

  // Check for max 2 decimal places
  const decimalPlaces = (numValue.toString().split('.')[1] || '').length;
  if (decimalPlaces > 2) {
    return false;
  }

  return true;
}

export default validateAmount;
