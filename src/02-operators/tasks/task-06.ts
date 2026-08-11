/**
 * An internet café charges customers Rp8,000 per hour. 
 * Customers are billed for every started hour. If the total playing time exceeds 5 hours, they receive a 15% discount.
 * Today, a customer used a computer for:
 * 7 hours and 35 minutes
 * 
 * 
 * You need to determine:
 * - Total playing time in minutes
 * - Remaining minutes after full hours
 * - Total billed hours
 * - Total payment before discount
 * - Discount amount
 * - Final payment
 */

const hourlyRate: number = 8000;
const hoursPlayed: number = 7;
const minutesPlayed: number = 35;

const totalMinutes: number = (hoursPlayed * 60) + minutesPlayed;

const remainingMinutes: number = totalMinutes % 60;

const totalBilledHours: number = Math.ceil(totalMinutes / 60);

const totalBeforeDiscount: number = totalBilledHours * hourlyRate;

const discountAmount: number = totalBilledHours > 5 ? totalBeforeDiscount * 0.10 : 0;

const finalPayment: number = totalBeforeDiscount - discountAmount;

console.log("Total Playing Time (minutes):", totalMinutes);
console.log("Remaining Minutes:", remainingMinutes);
console.log("Total Billed Hours:", totalBilledHours);
console.log("Total Before Discount:", totalBeforeDiscount);
console.log("Discount Amount:", discountAmount);
console.log("Final Payment:", finalPayment);