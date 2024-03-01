import { showTotals } from './tax-calculation.js';

//Changed the 1, 2, 3, 4, 5 for the prices arrayList numbers. MAKE SURE to pass the correct ArrayNumbers to calculate correctly
document.getElementById('root').innerHTML = showTotals([2.5, 9.99, 3.99, 18.59, 49.96]);
