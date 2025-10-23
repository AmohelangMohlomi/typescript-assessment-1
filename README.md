# typescript-assessment-1

This project is a **TypeScript coding assessment** designed to help you practice TypeScript fundamentals through real-world logic challenges.
Each question is adapted from Python exercises and rewritten in TypeScript.

---

## Project Structure

```
typescript-assessment-1/
│
├── assessment1.ts   # Main file with all 5 coding questions
└── README.md                  # This documentation file
```

---

## Getting Started

### 1. Clone or Create the Project

If you haven’t already:

```bash
mkdir typescript-assessment-1
cd typescript-assessment-1
```

Then create a new file:

```bash
touch assessment.ts
```

Copy the contents of the assessment file into it.

---

### 2. Install TypeScript and ts-node

If you don’t have them already:

```bash
npm install -g typescript ts-node
```

This allows you to run TypeScript files directly from the terminal.

---

### 3. Run the Assessment

You can run the file as normal:

```bash
npx ts-node assessment1.ts
```

Then implement your solutions for each of the following functions:

| Question | Function Name                      | Description                                                |
| -------- | ---------------------------------- | ---------------------------------------------------------- |
| 1        | `getDateOfBirth(idNumber: string)` | Extracts the date of birth from a South African ID number. |
| 2        | `getGender(idNumber: string)`      | Determines gender based on the 7th–10th digits.            |
| 3        | `getCitizenship(idNumber: string)` | Determines citizenship based on the 11th digit.            |
| 4        | `fizzBuzz(n: number)`              | Prints the FizzBuzz sequence up to `n`.                    |
| 5        | `checkWeirdness(n: number)`        | Classifies numbers as Weird, Not Weird, etc.               |

Each question includes JSDoc-style comments describing its purpose, arguments, and expected behavior.

---

## Testing Your Answers

You can test your solutions by adding simple `console.log()` statements under each function.
Example:

```ts
console.log(getDateOfBirth("9901021234081"));  // Expected output: "02/01/99"
```

To rerun your tests:

```bash
npx ts-node typescript-assessment.ts
```

---

## Resetting the Assessment

If you want to start over or clear all your code, use the built-in **reset command**.

Run:

```bash
npx ts-node assessment1.ts reset
```

This will automatically restore `assessment1.ts` to its original starter version (with all TODOs).

---

## Requirements

* Node.js 18+
* TypeScript 5+
* ts-node (for running TypeScript without compiling manually)

---

## Tips

* Use TypeScript’s **type system** effectively — prefer explicit types for parameters and return values.
* Keep your logic clean and readable; avoid unnecessary complexity.
* Use `npm run lint` or your IDE’s linter to ensure consistent code quality.
* Practice resetting and re-solving each question to reinforce your understanding.

---

## Goal

By completing this assessment, you’ll strengthen your TypeScript fundamentals —
especially **functions, conditionals, loops, string manipulation, and type safety** —
while getting comfortable with real-world coding challenges.

---

**Author:** Amohelang Mohlomi
**Purpose:** TypeScript self-assessment practice inspired by Python logic challenges.
