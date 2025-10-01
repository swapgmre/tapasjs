// Tasks
// Please complete the following tasks and post them on the tapaScript Discord under "40 Days of JavaScript".

// DO NOT USE AI to FIND ANSWERS. If you are stuck, let's discuss it on DISCORD and learn. Also, please note that none of the answers need you to create any UI. Just focus on the logic building and print the output on the browser console.

// 1. Write a Function to Convert Celsius to Fahrenheit
// Create a function celsiusToFahrenheit(celsius) that converts a temperature from Celsius to Fahrenheit. Formula: (Celsius * 9/5) + 32 = Fahrenheit


// function celsiusToFahrenheit(celsius) {
//   fahrenheit = (celsius * 9 / 5) + 32;
//   console.log(fahrenheit);
// }

// celsiusToFahrenheit(50);


// OR

// function celsiusToFahrenheit(celsius) {
//   return (celsius * 9 / 5) + 32;

// }

// let fahrenheit = celsiusToFahrenheit(50);

// console.log(fahrenheit);


// 2. Create a Function to Find the Maximum of Two Numbers
// Write a function findMax(num1, num2) that returns the larger of the two numbers. It should work for negative numbers as well.


// function findMax(num1, num2) {
//   if (num1 > num2) {
//     return num1;
//   } else {
//     return num2;
//   }
// }

// OR

function findMax(num1, num2) {
  return num1 > num2 ? num1 : num2
}

console.log("Max number is", findMax(1, 5));
console.log("Max number is", findMax(9, 3))
console.log("Max number is", findMax(-4, -2));


// 3. Function to Check if a String is a Palindrome
// Create a function isPalindrome(str) that checks if a given string is a palindrome (reads the same forward and backward). You can not use any string function that we have not learned in the series so far.

function isPalindrome(str) {
  let start = 0;
  let end = str.length - 1;

  while (start < end) {
    if (str[start] !== str[end]) {
      return false;
    }
    start++;
    end--
  }
  return true;
}

console.log(isPalindrome("racecar"));

// 4. Write a Function to Find Factorial of a Number
// Create a function factorial(n) that returns the factorial of n. Example 5! = 5 * 4 * 3 * 2 * 1


function factorial(n) {
  let result = 1;

  for (let i = 1; i <= n; i++) {
    result *= i;
  }

  return result;

}


// i = 1 1 <=5   i++ = 2  result = 1*1
// i=2  1<=5 i++=3  result = 1*2 =2
// i=3 3<=5 i++ =4 result = 2 * 3 =6 
// i=4 4<=5 i++ =5 result = 6*4 =24
// i =5 5<=5 i++ =6 result = 24* 5= 120

console.log(factorial(0));

// 5. Write a function to Count Vowels in a String
// Write a function countVowels(str) that counts the number of vowels (a, e, i, o, u) in a given string.

// function countVowels(str) {
//   let count = 0;

//   for (let i = 0; i <= str.length - 1; i++) {
//     let char = str[i];
//     if (char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u' || char === 'A' || char === 'E' || char === 'I' || char === 'O' || char === 'U') {
//       count++;
//     }

//   }

//   return count;
// }

// console.log(countVowels("Hello"));

// alternate

function countVowels(str) {
  let count = 0;

  for (let i = 0; i < str.length; i++) {
    let char = str[i];

    switch (char) {
      case 'a':
      case 'e':
      case 'i':
      case 'o':
      case 'u':
      case 'A':
      case 'E':
      case 'I':
      case 'O':
      case 'U':
        count++;
        break;
    }
  }

  return count;
}

console.log(countVowels("education"));



// 6. Write a Function to Capitalize the First Letter of Each Word in a Sentence
// Write a function capitalizeWords(sentence) that takes a sentence and capitalizes the first letter of each word. You can use the toUpperCase() method of string to convert the lowercase to uppercase.

function capitalizeWords(sentence) {

  let result = '';
  let capitalizeNext = true;

  for (let i = 0; i < sentence.length; i++) {
    let ch = sentence[i];

    if (ch === " ") {
      result += ch;
      capitalizeNext = true;
    } else {
      if (capitalizeNext) {
        result += ch.toUpperCase();
        capitalizeNext = false;
      } else {
        result += ch;
      }
    }

  }
  return result;
}

console.log(capitalizeWords("hello world"));

// 7. Use an IIFE to Print “Hello, JavaScript!”
// Write an IIFE that prints "Hello, JavaScript!" to the console. Here the Second word must be supplied using paramneter and argument.

(function (language) {
  console.log("Hello, " + language)
}("JavaScript!"));

// 8. Create a Simple Callback Function
// Write a function greet(name, callback), where callback prints a message using the name parameter.

// function greet(name, callback) {
//   callback(name);
// }

// function sayHello(name) {
//   console.log("Hello, " + name + "!")
// }


// greet("Swapnil", sayHello);

// anonymous callback:
// Main function that accepts a name and a callback
function greet(name, callback) {
  // Call the callback function and pass the name
  callback(name);
}

// Call greet and pass an anonymous function as callback
greet("Swapnil", function (name) {
  console.log("Welcome, " + name + "!");
});

greet("Swapnil", (name) => {
  console.log("Good to see you, " + name + "!");
})

// 9. Create Call Stack Execution Diagram for this flow
// function f1() {}
// function f2() {
//     f1();
// }
// f2();
// 10. Create Call Stack Execution Diagram for this flow
// function f1() {}
// function f2() {}
// function f3() {
//     f1();
// }
// f2();
// f3();
// f1();
