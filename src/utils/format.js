export const formatCurrency = (value) =>
  `$${Number(value || 0).toFixed(2)}`;

export const titleCase = (value = '') =>
  value
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

export const validateEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
