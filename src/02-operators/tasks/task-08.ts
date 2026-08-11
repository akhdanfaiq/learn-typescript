/**
 * A smart home monitors electricity usage every day.
 * Today's information:
 * | Information               | Value |
 * | ------------------------- | ----- |
 * | Previous Meter            | 25640 |
 * | Current Meter             | 25892 |
 * | Electricity Price per kWh | 1650  |
 * | Solar Panel Installed     | Yes   |
 * | Energy Saving Mode        | No    |
 * 
 * Business Rules
 * - Electricity usage is calculated from the meter difference.
 * - Houses with solar panels receive a 20% discount.
 * - Houses receive an additional 5% discount if Energy Saving Mode is enabled.
 * - A house qualifies for the Green Energy Program only if:
 *      - Solar panel is installed
 *      - Energy consumption is below 300 kWh
 *      - Energy Saving Mode is enabled
 * 
 * The system must calculate:
 * - Total energy consumption
 * - Electricity bill
 * - Final bill
 * - Green Energy Program eligibility
 */

const previousMeter: number = 25640;
const currentMeter: number = 25892;
const pricePerKwh: number = 1650;
const isSolarPanelInstalled: boolean = true;
const isEnergySavingMode: boolean = false;

const totalEnergyConsumption: number = currentMeter - previousMeter;

const electricityBill: number = totalEnergyConsumption * pricePerKwh;

let discountRate: number = 0;
if (isSolarPanelInstalled) {
  discountRate += 0.20; 
}
if (isEnergySavingMode) {
  discountRate += 0.05; 
}

const discountAmount: number = electricityBill * discountRate;
const finalBill: number = electricityBill - discountAmount;

const isEligibleForGreenProgram: boolean = 
  isSolarPanelInstalled && 
  totalEnergyConsumption < 300 && 
  isEnergySavingMode;

console.log(`Total Energy Consumption : ${totalEnergyConsumption} kWh`);
console.log(`Electricity Bill         : Rp ${electricityBill}`);
console.log(`Discount                 : Rp ${discountAmount}`);
console.log(`Final Bill               : Rp ${finalBill}`);
console.log(`Green Energy Eligible    : ${isEligibleForGreenProgram ? 'Yes' : 'No'}`);