console.log("Day 05: MASTERING Loops and Iterations");

// loops - doing task repetatively

// types of loop
// 1) for loop - for fixed number of iterations - how many times to do a task ?
// 2) while loop - if we don't know how mnay times we have to loop
// 3) do while loop - which actually guarantees atleast one time looping or one execution i.e. whatever the fact the loop will run atleast once


// for loop
// "A for loop is best when we know exactly how many times we need to run a block of code."

// syntax
/* for (initialization; condition; update){
      Code
 }  */

// intialization --> how are you going to start this loop, from where you want to start this loop

// condition - based on which condition you want to run the loop

// update - how do you want to update the value you intialized with so that your loop can move forward

// ex1

for (let count = 1; count <= 5; count++) {
  console.log("Iteration/Loop", count);
}


// Addition of even number between 1 to 100

let sum = 0;
for (let i = 1; i <= 100; i++) {
  if (i % 2 === 0) {
    // sum = sum + i;
    sum += i;
  }
}
console.log("Sum is", sum);

//  finding each characters in the word

let language = "JavaScript";

for (let i = 0; i < language.length; i++) {
  console.log(language.charAt(i));
}
// Use language.length when you're looping from start to end.
// Use language.length - 1 when you want to access the last character or loop backwards.

// Nested - a loop inside another loop is called nested loop
// **When to use it - It will be used when we want to work with multi dimensional data

// single dimension data = usually one row

// multi dimensional - is tables, grids, matrix, multiple rows multiple coloumns

//  and for nested loop we will be havin gone loop inside another loop

// Nested loop  ex
for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    console.log("Row", i, "Col", j);
  }
}

// Break and Continue

// Break stops the loop immediatley as soon as it encounters the break key word


for (let i = 1; i <= 5; i++) {
  if (i === 3) {
    break;
  }
  console.log(i);
}

// if console.log(i) is after the break the output will be till 2
// if we put console.log(i) before the break the output will be till 3

// continue - while break exists from the current loop whenever it encounters break, continue on the other hand skips the iteration
// So if we want to skip the particular iteration and then move to the next iteration then we use continue


for (let i = 1; i <= 5; i++) {

  if (i === 3) continue;
  console.log(i);

}

// Multiple counter
// There might be a case where you want to use multiple counter in a for loop

// In nested loop we have loop inside loop whereas in multiple counters in one loop we only one loop but we can use multiple counters

// counters - is the variable

// when we want to use multiple variable in a single loop
// we want to print 2 counters one going to the +ve side and the other towards the -ve side

for (let i = 1, j = 10; i <= 10 && j >= 1; i++, j--) {
  console.log(i, j);
}


for (let i = 1; i <= 5; i++) {
  let row = '';
  for (let j = 1; j <= i; j++) {
    row += "*"
  }
  console.log(row);
}


// While loop
// "A while loop runs as long as a given condition is true. It's best when we don't know in advance how many iterations are needed."

// syntax
/* while(condition){
      Code
 } */


//  ex

let counter = 1;

while (counter <= 5) {
  console.log(counter);
  counter++;
}


// looping on basisa of user input we will use while loop

// do-while loop
// "A do while loop ensures thta the code executes atleast once before checking the condition."


// syntax

/*
  do {
    Code
    }while(condition);
*/

// ex

let num = 1;

do {
  console.log(num);
  num++
} while (num <= 5);


// Infinite loop - loops that never terminates - result program crashing - unnecessary process usage



