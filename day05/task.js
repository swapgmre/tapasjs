// Tasks
// Please complete the following tasks and post them on the tapaScript Discord under "40 Days of JavaScript".

// DO NOT USE AI to FIND ANSWERS. If you are stuck, let's discuss it on DISCORD and learn. Also, please note that none of the answers need you to create any UI. Just focus on the logic building and print the output on the browser console.

// 1. Generate a Pyramid Pattern using Nested Loop as it is shown below:
// *
// * *
// * * *
// * * * *
// * * * * *

// let rows = 5;

// for (let i = 1; i <= rows; i++) {
//   let row = '';
//   for (let j = 1; j <= i; j++) {
//     row += "* "
//   }
//   console.log(row);
// }

// Christmas Tree with stand

let height = 5;

for (let i = 1; i <= height; i++) {
  let row = "";
  for (let s = 1; s <= height - i; s++) {
    row += ' ';
  }

  for (let star = 1; star <= 2 * i - 1; star++) {
    row += '*'
  }
  console.log(row);
}

let trunk = '';
for (let s = 1; s < height; s++) {
  trunk += ' '
}
trunk += '|';
console.log(trunk)

// 2. Craete Multiplication Table (Using for loop)
// Write a program to print the multiplication table of a given number up to 10. For Example: If N = 3, output should be:

// 3 x 1 = 3
// 3 x 2 = 6
// ...
// 3 x 10 = 30

let N = 3;

for (let i = 1; i <= 10; i++) {
  console.log(N + " X " + i + " = " + (N * i));
}

// 3. Find the summation of all odd numbers between 1 to 500 and print them on teh console log.

// let sum = 0;

// for (let i = 1; i <= 500; i++) {
//   if (i % 2 !== 0) {
//     sum += i
//   }
// }
// console.log(sum);

// OR

let sum = 0;

for (let i = 1; i <= 500; i += 2) {
  sum += i
}

console.log(sum);

// 4. Skipping Multiples of 3
// Write a program to print numbers from 1 to 20, but skip multiples of 3.

for (i = 1; i <= 20; i++) {
  if (i % 3 === 0) {
    continue;
  }
  console.log(i);
}

// 5. Reverse Digits of a Number (Using while loop)
// Write a program to reverse the digits of a given number using a while loop.

// Example:

// Input: 6789
// Output: 9876

let num = 6789;
let rev = 0;

while (num > 0) {
  let digit = num % 10;
  rev = rev * 10 + digit;
  num = Math.floor(num / 10);
}

console.log(rev);

// 6. Write your understanding on the difefrences between for, while, and do-while loop. Create their flow charts.