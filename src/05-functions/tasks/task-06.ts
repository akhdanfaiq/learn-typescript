/**
 * An online store wants to generate a daily sales dashboard. All transaction amounts are stored in an array.
 * Instead of writing one long program, the development team decides to split the calculations into reusable functions.
 * The dashboard should display:
 * - Total sales
 * - Highest transaction
 * - Lowest transaction
 * - Average transaction
 * - Number of transactions above Rp500,000
 * 
 * Student Tasks
 * Create the following functions:
 */
const sales = [
  125000,
  780000,
  250000,
  99000,
  540000,
  670000,
  180000,
  450000,
  310000,
  820000
];

// 1. Fungsi menghitung total penjualan
function calculateTotalSales(sales: number[]): number {
  let total = 0;
  for (const amount of sales) {
    total += amount;
  }
  return total;
}

// 2. Fungsi mencari transaksi tertinggi
function findHighestTransaction(sales: number[]): number {
  let highest = sales[0];
  for (const amount of sales) {
    if (amount > highest) {
      highest = amount;
    }
  }
  return highest;
}

// 3. Fungsi mencari transaksi terendah
function findLowestTransaction(sales: number[]): number {
  let lowest = sales[0];
  for (const amount of sales) {
    if (amount < lowest) {
      lowest = amount;
    }
  }
  return lowest;
}

// 4. Fungsi menghitung rata-rata penjualan
function calculateAverageSale(sales: number[]): number {
  if (sales.length === 0) return 0;
  return calculateTotalSales(sales) / sales.length;
}

// 5. Fungsi menghitung transaksi di atas nominal tertentu (Rp500.000)
function countLargeTransactions(sales: number[], minimumAmount: number): number {
  let count = 0;
  for (const amount of sales) {
    if (amount > minimumAmount) {
      count++;
    }
  }
  return count;
}

// Menampilkan Dashboard Penjualan Harian
console.log("=== DAILY SALES DASHBOARD ===");
console.log(`Total Sales : Rp ${calculateTotalSales(sales).toLocaleString("id-ID")}`);
console.log(`Highest Transaction : Rp ${findHighestTransaction(sales).toLocaleString("id-ID")}`);
console.log(`Lowest Transactio : Rp ${findLowestTransaction(sales).toLocaleString("id-ID")}`);
console.log(`Average Transaction : Rp ${calculateAverageSale(sales).toLocaleString("id-ID")}`);
console.log(`Large Transactions (> Rp500.000) : ${countLargeTransactions(sales, 500000)} transaksi`);