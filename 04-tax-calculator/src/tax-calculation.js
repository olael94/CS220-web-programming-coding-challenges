const taxGST = 5; //General Sales Tax (like Federal Sales Tax)
const taxPST = 8; //Provincial Sales Tax (like State Tax)

export const calculateTotal = (prices) => {
  // TODO: calculate the totals
  // Use the reduce method to sum up all the prices in the prices array located in the test file
  const beforeTax = prices.reduce((accumulatedPrices, initialPrice) => accumulatedPrices + initialPrice, 0);

  // Calculate the GST (General Sales Tax) based on the before-tax total
  const GST = beforeTax * (taxGST / 100);

  // Calculate the PST (Provincial Sales Tax) based on the before-tax total
  const PST = beforeTax * (taxPST / 100);

  // Calculate the sum total by adding the before-tax total, GST, and PST
  const sum = beforeTax + GST + PST;

  // Return an object containing the before-tax total, GST, PST, and sum total
  return {
    beforeTax,
    GST,
    PST,
    sum,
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
};
