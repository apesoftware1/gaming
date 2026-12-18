/**
 * Backend monetary values are integer minor units (15000 -> R150.00), so the amount
 * must be divided by 100 before display. The UI has always rendered "R150.00", so the
 * number is built with Intl.NumberFormat and the symbol prefixed, rather than using
 * en-ZA's currency style which renders a non-breaking space and comma decimals
 * ("R 150,00") and would not match the established design.
 */
const CURRENCY_SYMBOLS = { ZAR: 'R', USD: '$', EUR: '€', GBP: '£' };

const AMOUNT_FORMATTER = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export const formatCurrency = (minorUnits, currencyCode = 'ZAR') => {
  if (minorUnits === null || minorUnits === undefined) return null;

  const amount = Number(minorUnits);
  if (!Number.isFinite(amount)) return null;

  const symbol = CURRENCY_SYMBOLS[currencyCode] ?? `${currencyCode} `;
  return `${symbol}${AMOUNT_FORMATTER.format(amount / 100)}`;
};
