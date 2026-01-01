/**
 * @author Brayden Thistle
 * @version 1.0.0
 * @date 2025-12-31
 * @fileoverview this program calculates how long it will take for their starting bank account to reach the required amount to pay for post-secondary
 */

//variables
let BankAmount = Number(prompt("Enter the starting bank account amount:"));
const Interest = Number (prompt("Enter the yearly interest rate (as a percentage):"));
const debt = Number(prompt("Enter the amount needed for post-secondary education:"));
let years = 0;

//do while loop
do {
BankAmount = BankAmount + (BankAmount * Interest / 100)
years++
} while (BankAmount < debt);

//output
console.log(`It will take ${years} years for the starting bank account to reach the required amount for post-secondary education`);

console.log("\nDone.");

