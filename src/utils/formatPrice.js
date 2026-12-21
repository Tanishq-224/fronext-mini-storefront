
export const formatPrice = (amount, currency = "KZ") => {
  if (typeof amount !== "number" || !Number.isFinite(amount)) {
    return `0.00 ${currency}`;
  }

  const majorUnits = amount / 100;

  return `${new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(majorUnits)} ${currency}`;
};
