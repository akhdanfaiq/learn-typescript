/**
 * A university allows students to register for advanced programming courses only if they satisfy all academic requirements.

Registration Process

Step 1 — Academic Status
The student must:
 - Be actively enrolled.
 - Have completed tuition payment.

If either requirement is not satisfied:
Registration Rejected

Otherwise, continue.

Step 2 — Academic Requirements
The student must:
- Pass Programming Fundamentals.
- Pass Database Systems.
- Have a GPA of at least 3.20.
If these requirements are satisfied, continue.
Otherwise:
Academic Requirements Not Met

Step 3 — Seat Availability
If seats are still available:
- Registration Successful
Otherwise:
- Added to Waiting List

Student Information:
| Information                     | Value       |
| ------------------------------- | ----------- |
| Student Name                    | Nadia Putri |
| Active Student                  | Yes         |
| Tuition Paid                    | Yes         |
| Passed Programming Fundamentals | Yes         |
| Passed Database Systems         | Yes         |
| GPA                             | 3.45        |
| Seats Available                 | No          |

Student Tasks
- Declare all variables.
- Implement the registration workflow.
- Use nested conditional statements.
- Display the final registration result.
 */

const studentName: string = "Nadia Putri";
const isActiveStudent: boolean = true;     
const isTuitionPaid: boolean = true;           
const passedProgFundamentals: boolean = true;
const passedDatabaseSystems: boolean = true;   
const gpa: number = 3.45;
const isSeatsAvailable: boolean = false;          

let registrationResult: string = "";


if (isActiveStudent && isTuitionPaid) {
  const meetsAcademicReqs: boolean =
    passedProgFundamentals && passedDatabaseSystems && gpa >= 3.20;

  if (meetsAcademicReqs) {
    if (isSeatsAvailable) {
      registrationResult = "Registration Successful";
    } else {
      registrationResult = "Added to Waiting List";
    }
  } else {
    registrationResult = "Academic Requirements Not Met";
  }
} else {
  registrationResult = "Registration Rejected";
}

console.log(`Student Name        : ${studentName}`);
console.log(`Registration Status : ${registrationResult}`);