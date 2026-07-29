/**
 * The school cafeteria sells lunch packages to students. Today, Raka purchased 3 fried rice meals, each costing Rp18,000, and 2 bottles of mineral water, each costing Rp5,000. Because he is a member of the student council, he received a Rp10,000 discount.
 * The cashier wants to calculate:
 *  - Total price of fried rice
 *  - Total price of drinks
 *  - Total price before discount
 *  - Final amount to be paid
 *
 * Task:
 * 1. Use operators to calculate:
 *  - Total food price
 *  - Total drink price
 *  - Grand total
 *  - Final payment
 * 2. Display the calculation results.
 */

const friedRice: number = 18.000
const mineralWater: number = 5.000
const member: boolean = true
const discount: number = 10.000

console.log("Total food price")
console.log(friedRice*3)
console.log("Total drink Price")
console.log(mineralWater*2)
console.log("Total price")
console.log(friedRice*3+mineralWater*2-discount)