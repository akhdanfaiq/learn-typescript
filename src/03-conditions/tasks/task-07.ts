/**
 * A bank evaluates loan applications using the following policy.
 * First Screening
 * Applicants must satisfy both requirements:
 * - Monthly income is at least Rp8,000,000
 * - Credit score is at least 700
 * If they pass the first screening, continue to the second screening.
 * 
 * Second Screening
 * - Existing debt must not exceed 30% of monthly income.
 * - Employment status must be permanent.
 * 
 * 
 * Decision Rules:
 * - Pass both screenings → Loan Approved
 * - Pass first screening only → Manual Review
 * - Fail first screening → Loan Rejected
 * 
 * Today's applicant:
 * | Information        | Value       |
 * | ------------------ | ----------- |
 * | Applicant          | Andi Wijaya |
 * | Monthly Income     | 10000000    |
 * | Credit Score       | 725         |
 * | Existing Debt      | 2500000     |
 * | Permanent Employee | Yes         |
 * 
 * Student Tasks:
 * 1. Declare all variables.
 * 2. Implement both screening stages.
 * 3. Display the loan decision.
 */

const applicantName: string = "Andi Wijaya";
const monthlyIncome: number = 10000000;
const creditScore: number = 725;
const existingDebt: number = 2500000;
const isPermanentEmployee: boolean = true; 

let loanStatus: string = "";

const passesFirstScreening: boolean =
  monthlyIncome >= 8000000 && creditScore >= 700;

if (passesFirstScreening) {
  const maxAllowedDebt: number = 0.3 * monthlyIncome;
  const passesSecondScreening: boolean =
    existingDebt <= maxAllowedDebt && isPermanentEmployee;

  if (passesSecondScreening) {
    loanStatus = "Loan Approved";
  } else {
    loanStatus = "Manual Review";
  }
} else {
  loanStatus = "Loan Rejected";
}

console.log(`Applicant Name : ${applicantName}`);
console.log(`Decision       : ${loanStatus}`);