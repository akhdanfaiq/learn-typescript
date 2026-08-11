/**
 * An online marketplace wants to calculate the customer's final payment and reward points after checkout.
 * The customer purchases the following items:
 * | Product             |  Price | Quantity |
 * | ------------------- | -----: | -------: |
 * | Mechanical Keyboard | 850000 |        1 |
 * | Wireless Mouse      | 275000 |        2 |
 * | Monitor Stand       | 420000 |        1 |
 * 
 * Customer Information:
 * | Information       | Value                            |
 * | ----------------- | -------------------------------- |
 * | Voucher Value     | 100000                           |
 * | Premium Member    | Yes                              |
 * | Reward Point Rate | 1 point for every Rp50,000 spent |
 * 
 * Business Rules:
 * - Premium members receive 10% discount.
 * - Voucher is deducted after the membership discount.
 * - Reward points are calculated from the final payment before tax.
 * - VAT is 11%.
 * - Free shipping is available if:
 * - Premium member OR
 * - Final payment before tax exceeds Rp1,500,000.
 * 
 * The checkout system must calculate:
 * - Product subtotal
 * - Membership discount
 * - Voucher deduction
 * - Payment before tax
 * - VAT
 * - Final payment
 * - Reward points
 * - Free shipping eligibility

 */

interface Item {
  name: string;
  price: number;
  quantity: number;
}

const items: Item[] = [
  { name: "Mechanical Keyboard", price: 850000, quantity: 0 },
  { name: "Wireless Mouse", price: 275000, quantity: 0 },
  { name: "Monitor Stand", price: 420000, quantity: 1 }
];

const voucherValue: number = 100000;
const isPremiumMember: boolean = true;
const vatRate: number = 0.11;

// 1. Calculate Product Subtotal
const productSubtotal: number = items.reduce(
  (total, item) => total + item.price * item.quantity, 
  0
);

// discount member
const membershipDiscountRate: number = isPremiumMember ? 0.10 : 0;
const membershipDiscount: number = productSubtotal * membershipDiscountRate;

const voucherDeduction: number = voucherValue;

// before tax
const paymentBeforeTax: number = productSubtotal - membershipDiscount - voucherDeduction;

// tax
const vat: number = paymentBeforeTax * vatRate;

// final payment
const finalPayment: number = paymentBeforeTax + vat;

// reward point
//const rewardPoints: number = (paymentBeforeTax - 500000) / 50000;

const rewardPoints: number = paymentBeforeTax > 500000 ? paymentBeforeTax / 50000 : 0;


// free shpping
const isEligibleForFreeShipping: boolean = isPremiumMember || paymentBeforeTax > 1500000;

console.log(`Product Subtotal    : Rp ${productSubtotal.toLocaleString('id-ID')}`);
console.log(`Membership Discount : Rp ${membershipDiscount.toLocaleString('id-ID')}`);
console.log(`Voucher Deduction   : Rp ${voucherDeduction.toLocaleString('id-ID')}`);
console.log(`Payment Before Tax  : Rp ${paymentBeforeTax.toLocaleString('id-ID')}`);
console.log(`VAT (11%)           : Rp ${vat.toLocaleString('id-ID')}`);
console.log(`Final Payment       : Rp ${finalPayment.toLocaleString('id-ID')}`);
console.log(`Reward Points       : ${rewardPoints} points`);
console.log(`Free Shipping       : ${isEligibleForFreeShipping ? 'Yes' : 'No'}`);