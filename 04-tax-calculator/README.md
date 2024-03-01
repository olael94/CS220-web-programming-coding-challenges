[![Open in Codespaces](https://classroom.github.com/assets/launch-codespace-7f7980b617ed060a017424585567c406b6ee15c891e84e1186181d67ecf80aa0.svg)](https://classroom.github.com/open-in-codespaces?assignment_repo_id=14109116)
# Calculate Taxes & Totals

## Running Tests

```bash
npm install
npm test
```

## Running the Application

```bash
npm run dev
```

You are given an almost completed setup to calculate taxes and totals for a store in British Columbia, Canada. There are two taxes, GST and PST, and both need to be applied independently to the before-tax total to get the final price.

**Your task:**

Complete the `calculateTotal()` function by adding GST, PST, and sum properties to the totals object and performing the necessary math to get the right numbers in each property. You can see how these properties are displayed in the showTotals function below.

**Parameters:**

`prices`: A random array of prices, defined in the test code.

**Results:**

`string`: A text display of the Before tax price, GST and PST values, and the Sum total.

**Constraints:**

- The prices array always contains at least one number.
- The prices array may contain negative numbers.

Example:

Input: `[2.5, 9.99, 3.99, 18.59, 49.96]`
Result:

```text
Before tax: $85.03
GST: $4.25
PST: $6.80
-------------------
Sum total: $96.08
```

