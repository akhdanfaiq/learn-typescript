
/**
 * A company has a simple data-processing engine used to analyze transaction records.
 */

/** TASKS:
 * - Extract customer's name only in array
 * - Determine Transaction Category with rules below:
 *   - ≥ Rp2,000,000 → HIGH VALUE
 *   - ≥ Rp1,000,000 → MEDIUM VALUE
 *   - < Rp1,000,000 → LOW VALUE
 * - Calculate platform fee:
 *   - Paid transactions → 2%
 *   - Pending transactions → 1%
 *   - Cancelled transactions → 0%
 */

type TransactionStatus = "paid" | "pending" | "cancelled";
type TransactionCategory = "HIGH VALUE" | "MEDIUM VALUE" | "LOW VALUE";

type Transaction = {
    id: string;
    customer: string;
    amount: number;
    status: TransactionStatus;
};

const transactions: Transaction[] = [
    { id: "TRX001", customer: "Alya", amount: 850000, status: "paid" },
    { id: "TRX002", customer: "Budi", amount: 1250000, status: "pending" },
    { id: "TRX003", customer: "Citra", amount: 450000, status: "paid" },
    { id: "TRX004", customer: "Dimas", amount: 2100000, status: "paid" },
    { id: "TRX005", customer: "Eka", amount: 780000, status: "cancelled" }
];

type CategorizedTransaction = Transaction & { category: TransactionCategory };

const transactionsWithCategory: CategorizedTransaction[] = transactions.map(trx => {
    let category: TransactionCategory = "LOW VALUE";
    
    if (trx.amount >= 2000000) {
        category = "HIGH VALUE";
    } else if (trx.amount >= 1000000) {
        category = "MEDIUM VALUE";
    }

    return { ...trx, category };
});

// TASK 2: Calculate platform fee
type TransactionWithFee = Transaction & { platformFee: number };

const transactionsWithFee: TransactionWithFee[] = transactions.map(trx => {
    let feePercentage = 0;
    
    if (trx.status === "paid") {
        feePercentage = 0.02; // 2%
    } else if (trx.status === "pending") {
        feePercentage = 0.01; // 1%
    } 

    return { 
        ...trx, 
        platformFee: trx.amount * feePercentage 
    };
});

// ==== DISPLAY OUTPUT ====
console.log("====== TRANSACTIONS WITH CATEGORY ======");
console.table(transactionsWithCategory);

console.log("\n====== TRANSACTIONS WITH PLATFORM FEE ======");
console.table(transactionsWithFee);