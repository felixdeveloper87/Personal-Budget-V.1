// src/features/savings/utils/formatters.js

export const formatCurrency = (
  amount,
  { locale = 'en-US', currency = 'USD', minimumFractionDigits = 0, maximumFractionDigits = 0 } = {}
) => {
  if (typeof amount !== 'number') return '';
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits,
    maximumFractionDigits,
  }).format(amount);
};

export const formatNumber = (number, { locale = 'en-US' } = {}) => {
  if (typeof number !== 'number') return '';
  return new Intl.NumberFormat(locale).format(number);
};

export const formatPercentage = (percentage, decimals = 1) => {
  if (typeof percentage !== 'number') return '';
  return `${percentage.toFixed(decimals)}%`;
};

export const formatCompactCurrency = (amount, { locale = 'en-US', currency = 'USD' } = {}) => {
  if (typeof amount !== 'number') return '';
  if (Math.abs(amount) >= 1_000_000) {
    return `${new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    }).format(amount / 1_000_000)}M`;
  } else if (Math.abs(amount) >= 1_000) {
    return `${new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    }).format(amount / 1_000)}K`;
  }
  return formatCurrency(amount, { locale, currency });
};

export const formatDate = (input, { locale = 'en-GB', options = { day: '2-digit', month: 'short', year: 'numeric' } } = {}) => {
  const date = input instanceof Date ? input : new Date(input);
  if (isNaN(date)) return '';
  return new Intl.DateTimeFormat(locale, options).format(date);
};
