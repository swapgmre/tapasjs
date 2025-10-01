console.log("Day 04: MASTERING Control Flow");

// if
// if-else
// switch-case
// break
// continue


// if (condition) {

// } else {

// }

// if block if condition is met and else block if condition is not met

let catchingBus = true;

if (catchingBus) {
  console.log("I will reach on home on time")
} else {
  console.log("I will be late to reach")
}

// from line 20 the controll will be branched out
// either line 20,21,22 will be executed or 22,23,24 will be executed

// So their is no way from line 20 to 24 all lines will be executed, we are actually control the flow of execution


let age = 18;

if (age >= 18) {
  console.log("Eligible to vote");
} else {
  console.log("not eligile to vote");
}


//  let's build a grading system
//  if score is >= 90, Grade A
//  if score is >= 80, Grade B
//  if score is >= 70, Grade C
//  Fail

let score;

if (score >= 90) {
  console.log("Grade A")
} else if (score >= 80) {
  console.log("Grade B")
} else if (score >= 90) {
  console.log("Grade C")
} else {
  console.log("Fail")
}

// ***Note: with only if we have to check both score pass and fail condition so two blocks for same


let x = 0;

if (x === 0) {
  console.log(0);
}

if (x >= 0) {
  console.log("Greater than 0")
}

if (x <= 0) {
  console.log("Less than 0")
}

// if we want to exit with the satisfied condition then use if else and also the type of output.
// If we don't have to look for two sides of condition then use if block only

if (x === 0) {
  console.log(0)
} else if (x >= 0) {
  console.log("Greater than 0")
} else if (x <= 0) {
  console.log("Less than 0")
}



const condition = false;
const innerCondition = false;

if (condition) {
  console.log("Outer if")
  if (innerCondition) {
    console.log("Inner if")
  } else {
    console.log("inner else")
  }
} else {
  console.log("Outer else")
}

// else cannot exist alone without if



// Switch case

// When there multiple conditions and it grows for ex 10 or 12 conditions then if else is not the right choice

// A better choice would be if Else

let position = 5;

switch (position) {
  case 1: console.log("Print1");
    break;
  case 2: console.log("Print2");
    break;
  case 3: console.log("Print3");
    break;
  case 4: console.log("Print4")
    break;
  default:
    console.log("Nothing is matched")
}


// ex

let day = 8;

switch (day) {
  case 1: console.log("Monday");
    break;
  case 2: console.log("Tuesday");
    break;
  case 3: console.log("Wednesday");
    break;
  case 4: console.log("Thursday");
    break;
  case 5: console.log("Friday");
    break;
  case 6: console.log("Saturday");
    break;
  case 7: console.log("Sunday");
    break;
  default:
    console.log("Invalid Day Number")
}

// ex

let name = "Google";

switch (name) {
  case "Swapnil":
    console.log("My Name");
    break;
  case "google":
    console.log("A browser");
    break;
  default:
    console.log("You are neither google nor name");

}

// ***Note

// Why switch case is better than if else in some cases
//  Performance - if else has to handle with all the conditions but in case of switch case it is almost a fix value it is not about the condition but fix value
//  As it is having a fix value the advantage over here is switch statement often utilizes something called as jump table
//  When code gets compilied when the optimization happens the jump table gets created - it is like table of all these values and index. If there is table created already Swapnil and what to execute for swapnil and same for google.
// No if we see the variables value then we can search in the table very quickly because it is indexed and go that particular table row  directly and get that value and give it back
// In case of if and else it used to be always sequential go if not satisfied go to else again next else.
//  So the performace advantage of switch is noticable when you have too many conditions to check
// Use Case : if we have a logical condition score > 90 score is between 80 -90 we won't be using switch case at all because it is a complex logical condition but if we are checking for some fix value for example position it is not postion and something, then we use switch case

// Ternary operator
catchingBus ? console.log("I will reach home early") : console.log("I will be late");

// one way of achieveing if else like condition in switch case

const city = "Mumbai";
switch (city) {
  case "Mumbai":
  case "Bangalore":
  case "Kolkata":
  case "Agra":
  case "Jaipur":
    console.log("All these are in India");
    break;
  case "New York":
  default:
    console.log("It is in USA");

}