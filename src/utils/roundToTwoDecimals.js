/**
 * Round a number to exactly 2 decimal places
 *
 * Uses Math.round to avoid floating-point precision errors
 *
 * @param {number} value - Number to round
 * @returns {number} Number rounded to 2 decimals
 *
 * @example
 * roundToTwoDecimals(10.126);  // 10.13
 * roundToTwoDecimals(10.123);  // 10.12
 * roundToTwoDecimals(10);      // 10.00
 */
export function roundToTwoDecimals(value) {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return 0;
  }

  return Math.round(value * 100) / 100;
}

export default roundToTwoDecimals;
