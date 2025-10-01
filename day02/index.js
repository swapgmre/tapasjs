console.log("Day 02")

// Variables: Variables are used to store data in JS

// let, const, var are called specifiers - they actually control particular storage, where and who can access the value from particular storage

// let/const/var storage_name = value

// Value assignments " = " sign means assignment operator

// left side of the assignment operator is the variable name and on the right side it is the value assigned to the variable and before that we have specifier let/const

let fruit = "mango";
fruit = "kiwi";


let vegetable = "carrots";

fruit = vegetable;

console.log(fruit);

// two types of values in JS Primitive and Non-Primitive

// Primitive - Primitive are basic values - numbers, booleans, strings etc

// Non-primitive - Advance or complex value that we build using the primitive values - ex. functions, arrays, Objects etc.

// For any  primitve value the value when we do the assignment is passed by value

//  In the above exmaple the value of vegetables is carrots and value of fruit is mango when we do fruit =vegetable the fruit is in doubke quote or it is in text type or string type similarly right side of vegetable is also string type

// In JS primitive value is passed by value - it means when we assign to variables the right side variables value whatever value is their in that particular storage is passed to our left side storage

// So whatever the value of fruit is now replaced with carrots but the value on the right side is not changed.

// so only fruits value is changed and not vegetables value as it is on the right side, so only left side of the assignment operator value changes and not right side.

// Rules to name variables in different ways
//  - The name must have digits[0-9] or letters.
//  - The name can have $ and _.
//  - The first character must not be a digit.
//  - No reserve keywords

// let $ = 'dollar'; // valid
// let 2morrow; // not valid
// let _ = 'underscore';// valid
// let react-play // not valid

let myName = 'Swapnil'; //valid

let MyName = "Swapnil"; // valid

// above two are not the same variables as variables name is case sensitive

//  Variable Name Standards

//  - Use camelCase.
//  - Human Readable.
//  - The name should match the cause.

//  - 'var' : Function-scoped, can be redeclared (not recommended)
//  - 'let' : Block-scoped, can be reassigned
//  - 'const' : Block-scoped, **cannot** be reassigned

// ***var

var address = "Bangalore";

console.log(address);

// var address = "USA"; // redecalring 
address = 'USA';

console.log(address);

// ***let

let city = "Pune";

// console.log(city);

// let city = "USA";

// console.log(city);

city = "Mumbai"; // re-assigning
console.log(city);// Mumbai

// In 'let' we cannot re-declare the same variable again it will throw an error " Uncaught SyntaxError: Identifier 'city' has already been declared "

// but in let we can re-assign the same variable with different value


// ***const

// In "const" on ce we assign value to a variable using const we cannot change the value of that particular variable in later point of time

const country = "USA";

console.log(country);

country = 'India';

console.log(country); // Uncaught TypeError: Assignment to constant variable.


//  we can decalre variables either let or const in two ways

let age;

age = 12;


let name, salary, department;

//  we cannot declare const at later point of time

// const job; // not allowed



// Rules to avoid inconsistency and for clean programing
//  - We should be declaring variables only once
//  - We can assign values to variables as many times as we want depenign on the use case
// You may not want to assign values to variables which is only once declared based on the use case
//  We can use the variable name as many time as we needed in our programming,
// But using the keyword var, let, const and trying to declare variables multiple times that we should avoid



/* 
 - ** Primitive Data Types:
 - String - Text values ("Hello");
 - Number - Numberic values (25, 3.14);
 - Boolean - True/False (true, false)
 - Undefined - A variable  declared but not assigned (let x;);
 - Null - Represents "nothing" (let y = null)
 - BigInt - Large Number (BigInt(12345678901234567890))
 - Symbol - Unique identifiers(symbol("id"))

** Non-Primitive (Reference) Data Types: (note these build using the primitive values or can be build with non primitive as well)
- Object - Collection of key value pairs
- Array - Ordered list of values
- Function - Code that can be executed

/ Where are primitive and reference stored

/ There are two types of memory Stack and Heap

/ Primitive Data type is stored in stack memory

/  Reference Data type's value will be stored in Heap
/  In Heap each of the memory section will have a unique memory address. Using thtat unique address JS can reach out to that  particular memory segment or memory location and pickup the value from there. */

// / Whenever JS Engine executes any line of code it takes that line of code to three phases at high level three phases but also has 4th phase

// - Tokenizing
//   - Parsing
//   - Interpreting
//   - Code Generation (Machine generated code)

function sayName() {
  var name = 'someName';
  console.log('The name is,  ', name)

}
// JS does not run the code as it is
// JS has to first verify if the code written is as per the grammar or not. if as per language it will execute if not will throw an error

// -Tokenizing

// After getting token the parsing start JS - In parsing case JS will create a tree structure with all these tokens. This tree is called AST or Abstract Syntax Tree

// After parsing JS will start interpreting the code 


/*
- **Primitive Data Types:**
    - `String` - Text values ("Hello")
    - `Number` - Numeric values (25, 3.14)
    - `Boolean` - True/False (true, false)
    - `Undefined` - A variable declared but not assigned (let x;)
    - `Null` - Represents "nothing" (let y = null;)
    - `BigInt` - Large numbers (BigInt(12345678901234567890))
    - `Symbol` - Unique identifiers (Symbol("id"))
- **Non-Primitive (Reference) Data Types:**
    - `Object` - Collection of key-value pairs
    - `Array` - Ordered list of values
    - `Function` - Code that can be executed
  */