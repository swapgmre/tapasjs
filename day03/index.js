console.log("Day03 - Operators and Expressions");

// Operator - Symbols + - * /
// Operands - x + y, x and y are the operands
// Expression x = 2 Assignment Expression
// "=" Assignment Operator
// 3 + 4 is known as evaluating expression

// Operators

// Arithmetic Operator

let a = 12;
let b = 5;

console.log(a + b);
console.log(a - b);
console.log(b - a);
console.log(a * b);
console.log(a / b);

// exponential operator

console.log(a ** b);//

// Remainder Operator

console.log(a % b); //

let count = 5;
console.log(count++); // count = count + 1; //5
console.log(count);//5+1 = 6
//  if ++ is ont the right side it is called post increment

console.log(++count) // 6

// console.log(count--);
// console.log(--count);

// Assignment Operator
let x = 10;
// x = x + 5; 
x += 5; // x =x+5 (15)
x -= 3; // x = x -3  (12)
x *= 2; //x = x *2 (24)
x /= 4; // x = x / 4 (6)

// Comparison Operators

console.log("****Comparison Operators*****");

// loosely equal operator
console.log(4 == 5); // false
console.log(0 == false); // true which is wrong,it happens because JS converts it to nearest possible types
console.log(3 == '3'); //true which is wrong

console.log(3 != '3');

// strict equality operator: looks for the operands if they are equal and of the same type

// rules 
// 1) If operands are of different types - straightaway false
// 2) If bothe operands are null or undefined it will return true
console.log(null === null); //true
console.log(undefined === undefined); //true
// 3) if any of the operand is NaN it will return as false

console.log(3 === '3'); // false

// Comparing two objects with strict equality operator
let obj1 = {
  'name': 'Swapnil'
}
let obj2 = {
  'name': 'Swapnil'
}
console.log(obj1 === obj2); // false
console.log(obj1 !== obj2); //

// Why false ? We are not comparing values but are comapring the whole object and hence it returns false. Both are stored in different memory objects

// greater than lower than

// Logical operators

//  && || ?? !

// logical AND (&&)
// op1 && op2
// Rules: It checks from left
// if the first operand op1 can be converted to false then it will return the first operand op1 or otherwise it will retunr the second operand

console.log(false && false); // false
console.log(true && false); // false
console.log(true && true); // true
console.log(false && true); // false

console.log("Cow" && "Horse"); // Horse

console.log(4 > 5 && 4 === 6); //false

console.log(false || false); // false
console.log(true || false);// true
console.log(true || true); //true
console.log(false || true); // true

console.log("Cow" || "Horse"); // Cow

console.log(!false);

// Nullish coalescing is a  logical operator that returns its right-hand side operand when its left-hand side operand is null or undefined, and otherwise returns its left-hand side operand.
op1 ?? op2

let a1 = null ?? 1; //1
let a2 = undefined ?? 3; //3
const a3 = false ?? "Swapnil" // false
const a4 = 0 ?? "Swapnil"; // 0

// Conditional (ternary) operator

// condition ? exprIfTrue : exprIfFalse

const age = 26;
const beverage = age >= 21 ? "Beer" : "Juice";
console.log(beverage); // "Beer"

// Bitwise Operators

// 10 in decimal
// 10 in 32 bits representation of  0, 1

//  & | ^ ~ << >>

// 15 & 9
// 1111 & 1001 =

// 15 / 2 = 7(1);
// 7 / 2 = 3(1);
// 3 / 2 = 1(1)


// 9 / 2 =4(1);
// 4 / 2 = 2(0);
// 2 / 2 = 1(0)

// "in" operator used

// Grouping -  ()
// It controls the precedences of the operators
//  anything put in group will have higher precedence

let p = 1;
let q = 2;
let r = 3;

console.log(p + q * r);  // 1 + 2 + 3 = 1 + 6 = 7

console.log(p + (q * r)); // 7

console.log((p + q) * r); // (1 + 2) * 3 = 3 * 3 = 9

// typeOf - returns a string which indicates the tyoe of the operand

// typeof "swapnil"; //"string"
// typeof false // "boolean"

let size = 100;
console.log(typeof (size)); // number;

const numbers = [1, 2, 3, 4];
typeof numbers; // "object"

// ****
typeof null; // "object"

// instance of 