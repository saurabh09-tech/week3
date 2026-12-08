
const prompt = require('prompt-sync')();

// 1. Accept and display student information

console.log("===== STUDENT PORTFOLIO =====");

const fullName = prompt("Enter your Full Name: ");
const studentID = prompt("Enter your Student ID: ");
const labGroup = prompt("Enter your Lab Group Number: ");

console.log("\n===== STUDENT DETAILS =====");

console.log("Full Name: " + fullName);
console.log("Student ID: " + studentID);
console.log("Lab Group Number: " + labGroup);

// 2. Display current date and time

const currentDate = new Date();

console.log("\n===== CURRENT DATE AND TIME =====");
console.log(currentDate.toLocaleString());

// 3. Arrow function displaying favourite programming language

const favouriteLanguage = () => {
    console.log("\nMy favourite programming language is JavaScript.");
};

favouriteLanguage();

// 4. Add the last 4 digits of Student ID

if (!/^\d{4,}$/.test(studentID)) {
    console.log("Please enter a valid Student ID containing at least 4 digits.");
} else {
    const lastFourDigits = studentID.slice(-4);

    const uniqueValue = lastFourDigits
        .split("")
        .reduce((sum, digit) => sum + Number(digit), 0);

    console.log("\n===== UNIQUE VALUE =====");
    console.log("Last four digits: " + lastFourDigits);
    console.log("Sum of last four digits: " + uniqueValue);
}

console.log("\n===== PORTFOLIO TASK COMPLETED =====");

