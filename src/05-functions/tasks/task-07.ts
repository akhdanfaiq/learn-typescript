/**
 * A university stores enrollment information at following array
 * The university needs a report containing:
 * - Total students
 * - Active students
 * - Inactive students
 * - Software Engineering students
 * - Networking students
 * - Multimedia students
 * 
 * Complete following functions!
 */

const students = [
  {
    name: "Alya",
    major: "Software Engineering",
    active: true
  },
  {
    name: "Budi",
    major: "Networking",
    active: false
  },
  {
    name: "Citra",
    major: "Software Engineering",
    active: true
  },
  {
    name: "Dimas",
    major: "Multimedia",
    active: true
  },
  {
    name: "Eka",
    major: "Networking",
    active: false
  }
];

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
console.log(`Total Sales            : Rp ${calculateTotalSales(sales)}`);
console.log(`Highest Transaction    : Rp ${findHighestTransaction(sales)}`);
console.log(`Lowest Transaction     : Rp ${findLowestTransaction(sales)}`);
console.log(`Average Transaction    : Rp ${calculateAverageSale(sales)}`);
console.log(`Large Transactions (> Rp500.000) : ${countLargeTransactions(sales, 500000)} transaksi`);