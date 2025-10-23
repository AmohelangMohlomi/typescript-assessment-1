// // ============================
// // RESET SCRIPT (at bottom)
// // ============================


// // if (process.argv.includes("reset")) {
// //     // Use CommonJS-style require instead of import() for compatibility
// //     const fs = require("fs");

// //     const
// /**

// * ===========================================================
// * TYPESCRIPT ASSESSMENT
// * Converted from your original Python exercises
// * ===========================================================
// *
// * To reset this file back to the original version:
// * Run: npx ts-node typescript-assessment.ts reset
// *
// * NOTE:
// * * Each question includes only descriptions and TODOs.
// * * Implement and test each function directly in this file.
// * ===========================================================
//   */

// // ============================
// // QUESTION 1
// // ============================
// /**

// * Extracts the date of birth from a South African ID number.
// *
// * The first 6 digits of the ID represent the date of birth in the format YYMMDD.
// * This function should convert it to the format DD/MM/YY.
// *
// * @param idNumber - A 13-digit South African ID number.
// * @returns The date of birth in the format DD/MM/YY.
// *
// * Example:
// * getDateOfBirth("9901021234081") → "02/01/99"
//   */
//   export function getDateOfBirth(idNumber: string): string {
//   // TODO: Implement function
//   return "";
//   }

// // ============================
// // QUESTION 2
// // ============================
// /**

// * Determines the gender based on digits 7 to 10 of a South African ID number.
// *
// * The 7th to 10th digits form a number (SSSS) used to differentiate individuals.
// * * If this number is less than 5000, the person is female.
// * * If it is 5000 or greater, the person is male.
// *
// * @param idNumber - A 13-digit South African ID number.
// * @returns "Male" or "Female".
// *
// * Example:
// * getGender("9901025000081") → "Male"
//   */
//   export function getGender(idNumber: string): string {
//   // TODO: Implement function
//   return "";
//   }

// // ============================
// // QUESTION 3
// // ============================
// /**

// * Determines the citizenship status based on the 11th digit of a South African ID number.
// *
// * The 11th digit indicates citizenship:
// * * 0: South African citizen
// * * 1: Non-South African (permanent resident)
// *
// * @param idNumber - A 13-digit South African ID number.
// * @returns "South African" or "Non-South African".
//   */
//   export function getCitizenship(idNumber: string): string {
//   // TODO: Implement function
//   return "";
//   }

// // ============================
// // QUESTION 4
// // ============================
// /**

// * FizzBuzz program that prints numbers from 1 to n.
// *
// * * For multiples of 3, print "Fizz".
// * * For multiples of 5, print "Buzz".
// * * For multiples of both 3 and 5, print "FizzBuzz".
// *
// * @param n - The upper limit of the sequence (inclusive).
// * @returns void (print each item to the console)
//   */
//   export function fizzBuzz(n: number): void {
//   // TODO: Implement function
//   }

// // ============================
// // QUESTION 5
// // ============================
// /**

// * Determines the "weirdness" of an integer based on specific rules.
// *
// * Rules:
// * * If n == 0 → "Neutral"
// * * If n is positive and odd → "Weird"
// * * If n is positive and even:
// * * 2–5 → "Not Weird"
// * * 6–20 → "Weird"
// * * > 20 → "Not Weird"
// * * If n is negative and even → "Very weird"
// * * If n is negative and odd → "Extremely Weird"
// *
// * @param n - The integer to evaluate.
// * @returns A string describing the number's weirdness.
// *
// * Example:
// * checkWeirdness(4) → "Not Weird"
//   */
//   export function checkWeirdness(n: number): string {
//   // TODO: Implement function
//   return "";
//   }
//   `;
//   fs.writeFileSync(__filename, original.trim() + "\n");
//   console.log("✅ Assessment has been reset to its original state!");
//   });
// }
