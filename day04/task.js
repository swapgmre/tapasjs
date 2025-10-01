// Please complete the following tasks and post them on the tapaScript Discord under "40 Days of JavaScript".

// DO NOT USE AI to FIND ANSWERS. If you are stuck, let's discuss it on DISCORD and learn. Also, please note that none of the answers need you to create any UI. Just focus on the logic building and print the output on the browser console.

// 1. What will be the output of this code snippet and why?
// let day = "Monday";

// switch (day) {
//   case "monday":
//     console.log("It's the start of the week.");
//     break;
//   default:
//     console.log("It's a normal day.");
// }

// op:It's a normal day


// 2. Build an ATM Cash Withdrawal System
// Rajan goes to the Axis bank ATM. He enters an amount to withdraw. The ATM only allows multiples of 100. Print “Withdrawal successful” if valid, otherwise print “Invalid amount”.

// let amount = 225;

// if (amount % 100 === 0 && amount > 0) {
//   console.log("Withdrawal successful");
// } else {
//   console.log("Invalid amount");
// }

// 3. Build a Calculator with switch-case
// Write a simple calculator that takes an operator (+, -, , /, %) as input, and performs the operation on two numbers. Print the output on the console.

// let num1 = 6;
// let num2 = 2;
// let operator = "%";

// switch (operator) {
//   case '+': {
//     console.log(num1 + num2);
//   }
//     break;
//   case '-': {
//     console.log(num1 - num2);
//   }
//     break;
//   case '/': {
//     if (num2 !== 0) {
//       console.log(num1 / num2);
//     } else {
//       console.log("Cannot divide by 0")
//     }
//     break;
//   }
//   case '%': {
//     console.log(num1 % num2)
//   }
//     break;
//   default:
//     console.log("Invalid Operator")
// }


// 4. Pay for your movie ticket
// Imagine, the INOX charges ticket prices based on age:

// Children (<18 years): $3
// Adults (18 - 60 years): $10
// Seniors (60+ years): $8
// Write a program that prints the ticket price based on the person’s age.

// let age = 0;

// if (age < 18) {
//   console.log("Children - $3")
// } else if (age <= 60) {
//   console.log("Adults - $10")
// } else if (age > 60) {
//   console.log("Seniors- $8");
// } else {
//   console.log("Invalid input")
// }


// 5. Horoscope Sign Checker
// Write a program that prints the zodiac sign(Aries, Taurus, Gemini, etc.) based on a person’s birth month. Make it month bases, not date based. Like March and April borns are Aries, Aplil and May born are Taurus, and so on. Do not use if-else.

let month = 4; // April

switch (month) {
  case 3:
  case 4:
    console.log("Your zodiac sign is Aries");
    break;
  case 5:
    console.log("Your zodiac sign is Taurus");
    break;
  case 6:
    console.log("Your zodiac sign is Gemini");
    break;
  case 7:
    console.log("Your zodiac sign is Cancer");
    break;
  case 8:
    console.log("Your zodiac sign is Leo");
    break;
  case 9:
    console.log("Your zodiac sign is Virgo");
    break;
  case 10:
    console.log("Your zodiac sign is Libra");
    break;
  case 11:
    console.log("Your zodiac sign is Scorpio");
    break;
  case 12:
    console.log("Your zodiac sign is Sagittarius");
    break;
  case 1:
    console.log("Your zodiac sign is Capricorn");
    break;
  case 2:
    console.log("Your zodiac sign is Aquarius");
    break;
  default:
    console.log("Invalid month");
}


// 6. Which Triangle?
// A triangle has 3 sides. A Triangle type is determined by its sides:

// All sides equal is called, Equilateral Triangle.
// Two sides equal is called, Isosceles Triangle.
// All sides different is called, Scalene Triangle.
// Take the sides of a triangle as input and write a program to determine the triangle type. Change the inputs everytime manually to see if the output changes correctly.

let a = 5;
let b = 6;
let c = 7;

if (a === b && b === c) {
  console.log("Equilateral Triangle.")
} else if (a === b || b === c || a === c) {
  console.log("Isosceles Triangle.")
} else {
  console.log("Scalene Triangle.")
}