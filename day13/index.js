

// "this" Inside of an Object - Implicit Binding - here this keyword is bound to the object on which this particular method is invoked

// const employee = {
//   id: "A5678",
//   firstName: "Swapnil",
//   lastName: "G",

//   returnThis: function () {
//     return this;
//   },

//   getFullName: function () {
//     return `${this.firstName} ${this.lastName}`
//   }
// }

// console.log("Employee Id", employee.id);
// console.log("this inside the employee object ", employee.returnThis());

// console.log("Constructed Full Name using this ", employee.getFullName());


// const tom = {
//   name: "Tom",
//   age: 7
// }

// const jerry = {
//   name: "Jerry",
//   age: 3
// }

// function greetMe(obj) {
//   obj.logMessage = function () {
//     console.log(`${this.name} is ${this.age} years old!`);
// //   }
//   console.log(obj); //{name: 'Tom', age: 7, logMessage: ƒ}
// }

// greetMe(tom);
// tom.logMessage();

// greetMe(jerry);
// jerry.logMessage();


// Inside Function

// function sayName() {
//   console.log("this inside a function", this);
// }

// sayName(); //points to window obj

// this keyword is not at all bound to the function sayName, here sayName function is declared in the global scope, this not refering to that particular function at all rather it is goin to its outer scope



// ex 2 this in Nested function

// function outer(a) {
//   console.log("this inside an outer function ", this); // normally global object and in strict mode undefined

//   return function inner(b) {
//     console.log("this inside an inner function ", this); //normally global object and in strict mode undefined
//   }
// }


// const outerResult = outer(5)
// outerResult(3);

// this inside an arrow function

// const getFood = () => {
//   this;
// };

// console.log("this inside arrow function defined in global scope", getFood()); // strict mode- undefined and window if it is in global scope

// arrow function has no self this


// 1. const getFood = () => { this; };
// This has a block body, and you're not returning anything explicitly.

// So it implicitly returns undefined.

// Even though this exists, you're not doing anything with it.

// Equivalent to:

// js
// Copy
// Edit
// const getFood = () => {
//   return undefined;
// };

const food = {
  name: "mango",
  color: "yellow",

  // getDesc: () => `${this.name} is ${this.color}`

  // getDesc: function () {
  //   return `${this.name} is ${this.color}`
  // }

  getDesc: function () {
    return () => `${this.name} is ${this.color}`;
  }

}


// console.log(food.getDesc()());

// or

const descFunc = food.getDesc();
console.log(descFunc());

// in object this in arrow function will point to its parent so object parent in above example is window

// ****where arrow function is lexical defined because arrow function has no lexical scope and takes it parents lexical scope


// explicit binding - is binding of this keyword to something which is very unrelated
// if you want to refer being in one execution context from any othr execeution context that is where we will use explicit binding

// Explicit Binding - call, apply, bind

// The call method

function greeting() {
  console.log(`Hello, ${this.name} belongs to ${this.address}`);
}

const user = {
  name: "Swapnil",
  address: "All of YOU!"
};

// I want to call this greeting function in the context of the user object
// It means i have to somehow relate user object to "this keywod in the function"

greeting.call(user);

// call method with parameter

const likes = function (hobby1, hobby2) {
  console.log(this.name + " likes " + hobby1 + " , " + hobby2);
}

const person = {
  name: "Swapnil",
}

likes.call(person, "teaching", "blogging");

// problem with call function - the number of arguments we are passing with comma separated way

// Instead we can create an array

// const hobbiesToApply = ["Wokrout", "Walking"];

// likes.apply(person, hobbiesToBind);

// bind() - only difference from call, bind - it won't give us the result of the execution of the funtion on which we are calling the bind rather it will return a completely new function tha we can execute at a later point of time to get desired output

const newHobbies = function (hobby1, hobby2) {
  console.log(this.name + " likes " + hobby1 + " , " + hobby2);
}

const officer = {
  name: 'Bob',
}

const newFn = newHobbies.bind(officer, "Dancing", "Singing");

newFn();


//  the new  binding or contructor function - when we are creating object using new keyword from the constructor function and when we are calling the method and we have this keyword, this keyword will refer to the object we are calling on

const Cartoon = function (name, animal) {
  this.name = name;
  this.animal = animal;
  this.log = function () {
    console.log(this.name + " is a " + this.animal);
  }
};

const tomCartoon = new Cartoon("Tom", "Cat");
tomCartoon.log();

const jerryCartoon = new Cartoon("Jerry", "Mouse");
jerryCartoon.log();

// ex

const user1 = {
  name: "Swapnil",
  greet: function () {
    const inner = () => {
      console.log(`Hello, ${this.name}!`);
    }
    inner();
  }
}

user1.greet();
//OP - Hello, !

// Our rule says when this is used inside our standalone function not a object method. Inside our method we have standalone function which will point to window function or if in strict mode undefined

// How to fix it ? - Instead of standalone function what if we  convert to arrow function ?

// Rule of arrow function : Wherever the arrow function is lexical placed it does not have its own this, but it will look into its parent scope.

// this here of inner function is pointing to the user object scope

// ***this is one of the reason arrow function has been brought 

const obj = {
  name: "John",
  greet: function () {
    console.log(`Hello, ${this.name} `)
  }
}

const greetFn = obj.greet;

// greetFn();

// obj.greet is returning a function that we are storing in greetFn but greetFn() when invoked is execuitng in the global execuiton context and the funtion is completely detached from the obj. If we are doing obj.greet() it means the this is already attached to the object.

// But if we are storing and executing it we do not have any context of obj at all, that means the this cannot be referring to obj at all

// For this we require the concept of explicit binding

// What we can do is we can use call method

greetFn.call(obj) // so here we are providing the  ref here obj