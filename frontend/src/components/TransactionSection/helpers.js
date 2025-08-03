export const safeAmount = (value) => {
  const num = Number(value);
  return isNaN(num) ? 0 : num;
};

export const formatCurrency = (value) => {
  const num = Number(value);
  if (isNaN(num)) return '—';
  return `£${num.toFixed(2)}`;
};
