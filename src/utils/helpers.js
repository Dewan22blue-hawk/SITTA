/**
 * Generates the next sequential DO (Delivery Order) number for the current year.
 * Example: If the last DO was DO2025-003, the next will be DO2025-004.
 * If no DO exists for the current year, it starts from DO{YYYY}-001.
 *
 * @param {Object} existingDOs - An object where keys are existing DO numbers.
 * @returns {string} The next DO number.
 */
export function nextDONumber(existingDOs) {
  const currentYear = new Date().getFullYear();
  const prefix = `DO${currentYear}-`;

  const doNumbersForCurrentYear = Object.keys(existingDOs)
    .filter(key => key.startsWith(prefix))
    .map(key => parseInt(key.replace(prefix, ''), 10))
    .filter(num => !isNaN(num));

  const lastSequence = doNumbersForCurrentYear.length > 0 ? Math.max(...doNumbersForCurrentYear) : 0;
  const nextSequence = lastSequence + 1;

  return `${prefix}${nextSequence.toString().padStart(3, '0')}`;
}