console.log("Day 10")

// Types of Scope in JS
// 1) Global Scope
// 2) Function Scope
// 3) Block Scope
// 4) Module Scope

// 1) Global Scope
// Variables declared outside of any function or block scope are in the global scope

// const name = "Swapnil"

// function greeting() {
//   console.log("Hello ", name);
// }

// greeting();

// console.log(name); //"Swapnil"

// 2) Function Scope: Variables declared inside a function are only accessible within that function.

// function toDo() {
//   let task = "Learning 40 days of JS"
//   console.log(task);
// }

// toDo();

// console.log(task);

// 3) Block Scope: Variables delcared using inside {} cannot be accessed outside the block.

{
  var count = 10;
  console.log(count);
}
console.log(count);

// var is always function scoped and let and cosnt are block scoped

// scope chain

// let globalVar = " I am a GLobal Variable";

// function outer() {
//   let outerVar = "I am an Outer Variable";

//   function inner() {
//     let innerVar = "I am  an Inner Variable"

//     console.log(innerVar); // " I am  an Inner Variable"
//     console.log(outerVar); // "I am an Outer Variable "
//     console.log(globalVar); // " I am a GLobal Variable"
//   }
//   inner();

// }
// outer();

// console.log(outerVar); //ReferenceError outerVar is not defined

var count = 10;

function outer() {
  var count = 20;

  function inner() {
    var count = 30;
    console.log(count);
  }
  inner();
  console.log(count);

}

outer();
console.log(count);

// variable shadowing