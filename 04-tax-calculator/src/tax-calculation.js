const taxGST = 5;//General Sales Tax (like Federal Sales Tax)
const taxPST = 8;//Provincial Sales Tax (like State Tax)

export const calculateTotal = (prices) => {
  // TODO: calculate the totals
  return {
    beforeTax:0,
    GST:0,
    PST:0,
    sum:0
  };
};

export const showTotals = (prices) => {
  const totals = calculateTotal(prices);
  return `
      Before tax: $${totals.beforeTax.toFixed(2)}
      GST: $${totals.GST.toFixed(2)}
      PST: $${totals.PST.toFixed(2)}
      -----------------
      Sum total: $${totals.sum.toFixed(2)}
  `;
}
