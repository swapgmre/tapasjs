console.log("MASTERING Functions in JavaScript With Quizzes");

// What is a Function?

// Defining a Function ?

// Define or Declare a Function
// function printThis() {
//   console.log("Printing....")
// }

// printThis();  // Call or Invoke a function

// // Function as Expression

// let printMe = function () {
//   console.log("Print Me")
// }

// printMe();

// console.log(printMe);

// // Default and 

// function sum(a, b) {    //parameters/placeholders
//   const result = a + b;
//   // console.log(result);
//   return result;

// }

// sum(5, 5); //arguments


// let result = sum(10, 4);

// function double(x) {
//   return 2 * x;
// }

// console.log(double(result));



// function calc(a, b = 0) {
//   return (2 * (a + b));
// }

// const resVar = calc(2);
// console.log(resVar);

// Rest Parameters

// function calculateThis(x, y, ...rest) {
//   console.log(x, y, rest)
// }

// calculateThis(1, 2, 3, 4, 5, 6, 7, 8, 9);

// remmeber for rest parameters javascript will form an array and stor it
// rest parameter should be the last parameter

// Function Nesting - function inside another function

// function outer() {
//   console.log("Outer");

//   return function inner() {
//     console.log("Inner")
//   }
//   //inner();
// }

// let retFunc = outer();
// console.log(retFunc());

// Callback Functions - A function we can pass as an argument to another function and call thta function tha we are passing some point in time later

// function foo(func) {
//   console.log("foo");

//   func();
// }

// foo(function () {
//   console.log("buz")
// })

// the same with name function


// function foo(func) {
//   console.log("foo");

//   func();
// }

// const buz = function () {
//   console.log("buz");
// }

// foo(buz);


// Call back function will be called based on condition

// const toCallBuz = true;

// function foo(func) {
//   console.log("foo");
//   if (toCallBuz) {
//     func();
//   }
// }

// foo(function () {
//   console.log("buz")
// })

// **** Why would we create a function without a name at all ? We will gove function a name only because after defining the function later point in tmime we have to invoke or call the function with that name but if we wan to define the function and pass it along the same time without a name we call anoynmous function

// Pure Function & HOF

// Pure Function - Pure function is a function that returns or provides the same output for the same input, as long as we are providing the same input it will give the same output

let greetingMsg = "Hola "

function greeting(name) {
  return greetingMsg + name;
}

console.log(greeting("Swapnil"));
console.log(greeting("Swapnil"));

greetingMsg = "Namaste"

console.log(greeting("Swapnil"));
console.log(greeting("Swapnil"));
console.log(greeting("Swapnil"));

//  for the above imoure function for the same input we are not going to produce the same output because its output is quite influenced by something that is outside the control of the function, this something outside of the function is called sideeffects, ideally try making our function as pure as possible, for predictablility and easy to debugging but in reality it is hard to make every function a pure function

// HOF -Higher Order Function is a function that takes another function as a parameter and argument and return function from it.
// HOF is different from callback it can take a function as an argument or return a function from it


function getCamera(camera) {
  camera();
}

getCamera(function () {
  console.log("Sony");
});


function returnFunction() {
  return function () {
    console.log("hello")
  }
}

const retFun = returnFunction();
retFun();

// Arrow Function

function greetMe1() {
  console.log("hello")
}


const greetMe = () => {
  console.log("hello")
}

greetMe();

// IIFE -
(function (name) {
  console.log("Hello" + name)
})("Swapnil");

// Call Stack

// Recursion - Recursion is function calling itself
//  When we use recursion we have to keep two things in mind -
// Why do we need recursion // If we use recursion we need exit criteria or base condition

function foo() {
  foo();
}

function fetchWater(count) {
  console.log("Fetching Water...", count);
  if (count === 0) {
    console.log("No more water is left to fetch...");
    return;
  }
  fetchWater(count - 1)
}

fetchWater(5);