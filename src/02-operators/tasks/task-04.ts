/**
 * An online store is processing a customer's shopping cart.
 * The customer purchased:
 * 
 * | Product             |  Price | Quantity |
 * | ------------------- | -----: | -------: |
 * | Mechanical Keyboard | 850000 |        1 |
 * | Wireless Mouse      | 275000 |        2 |
 * | Mouse Pad           | 120000 |        1 |
 * 
 * Business Rules:
 * - Customers receive 10% discount if the total purchase exceeds Rp1,000,000.
 * - Only Premium members receive free shipping.
 * - Every purchased product increases the total item counter.
 * 
 * Additional Information: Current customer is Premium member.
 * 
 * Task:
 *  - Calculate subtotal.
 *  - Count the total purchased items using an increment operator.
 *  - Determine whether a discount should be applied.
 *  - Calculate the final payment.

 */

const mechanicalKeyboard: number = 850000;
const wirelessMouse: number = 275000;
const mousePad: number = 120000;
const isPremiumMember: boolean = true;

let subtotal: number = mechanicalKeyboard + (wirelessMouse * 2) + mousePad; 

let totalItems: number = 0;
// 1 Mechanical Keyboard
totalItems++; 
// 2 Wireless Mice
totalItems++; 
totalItems++; 
// 1 Mouse Pad
totalItems++; 

const discountAmount: number = subtotal > 1000000? subtotal * 0.10 : 0;
const finalPayment: number = subtotal - discountAmount;

console.log("Subtotal:", subtotal);
console.log("Total Items Purchased:", totalItems);
console.log("Discount Amount:", discountAmount);
console.log("Final Payment:", finalPayment);