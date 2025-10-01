//  1. Different types of Error in JavaScript

// parsing error - are more like syntactical error, JS program itself does not understand how to fix the error - ite means grammmar of the program is itself broken - it means JS is not able to proceed or parse the script to the op we are expecting - so have to fix the error


// runtime error -the code syntaxes looks great, but their might be certain value their might be certain condition that produces certain kind of error condition when your program runs

// What is an Exception in JS ?
//Ans: Exception are runtine errors that disrupt program execution.

// ex

// console.log(x); //refereneError : x is not defined

// let obj = null;
// console.log(obj.name); //TypeError: Cannot read properties of null(reading 'name')

// console.log("hi"  // uncaught syntaxError missing ) after argument list

// Range Error

// let arr = new Array(-1); //Array can have 0 or more elements // rangeError: Inavalid Array Length

// decodedURIComponent("%"); //URIError
// eval("var a = ;"); //EvalError // Don't use eval in JS


//  2. try..catch syntax and flow
// Handling Error with try...catch

// try {
//   // logic or code
// } catch (err) {
//   // handle error
// }

/*
  1. Code inside try gets executed
  2. If no error in the try block, the catch block will be ignored and will not be executed.
  3. If there is an error in the try block, the execution of the try block will be suspended  and the control will move to the catch block. In the catch block you can find the error details and do the needful.

*/

// ex

try {
  console.log("execution starts here");
  abc;
  console.log("execution ends here");

} catch (err) {
  console.error("An Error has occured");

  console.log(err.name); // what is the name of that particular error that occured over here
  console.log(err.message); // human readable textual message including details of error
  console.log(err.stack); // gives us the current call stack - gives sequence of all the calls that lead to the particular error
}





//  3. Real- World use cases with try...catch
function divideNumber(a, b) {
  try {
    if (b === 0) {
      throw new Error("Division by zero is not allowed");
    }
    const result = a / b;
    console.log(`The result is ${result}`);

  } catch (err) {
    console.err("Got a Math Error:", err.message);
  }
}

divideNumber(15, 3);
divideNumber(15, 0);



// throw is used when we don't want JS to wait for the whole code block to execute and got to catch block

//err is an object Error is a constuctor function once we have to instance of the constructor function we will use new keyword in front of it and pass error message

// Any code below throw new Error will not be executed it will go to catch block and throw the error

// we can also create above throw new error by storing it
// const err =  new Error("Division by zero is not called");
// throw err;


const person = {
  name: "Swapnil",
  address: {
    city: "Mumbai",
  }
}

function getPostalCode(user) {
  try {
    console.log(user.address.country.postalCode)

  } catch (err) {
    console.err("Error accessing property: ", err.message);
  }
}

getPostalCode(person);

// 
function validateAge(age) {
  try {
    if (isNaN(age)) {
      throw new Error(`Invalid input: Age must be a number. Your inout is ${age}`);
    }
    console.log(`User's age is: ${age}`);

  } catch (err) {
    console.error("Validation Error: ", err.message);
  }
}


validateAge(30);
validateAge("Swapnil");

//  4. Throwing Error
//  5. Rethrowing Error - Rethrowing comes into picture when we catch an error in our catch block, then we can process it and after processing it and throw it again from  the catch block so that the caller of the code gets that exception back and do something with it

// Use Case - As a function you don't want to decide what you want to do that error rather caller of the function has the liverty or power to do whatever they want to do with that error

// here we do not have to use new keyword and invocation of the validateForm should be inside a try cath

function validateForm(formData) {

  try {
    if (!formData.username) throw new Error("Username is mandatory");
    if (!formData.email.includes("@")) throw new Error("Invalid email format!");

  } catch (err) {
    console.err("Validation Issues Found: ", err.message)
    throw error; // rethrow
  }

}
try {
  validateForm({ username: "Swapnil", email: "bademail" });
} catch (err) {
  console.log("Showing error message for user creation", err.message);
}

//  6. The try..catch..finally

try {
  // Code that may thow an error

} catch (err) {
  // Code to handle the error

} finally {
  // Code that always runs (cleanup actions)

}

//finally block will be executed always -used in clean up function like closing connections like database connection, holding any resources like file system etc


function processInformation(information) {
  try {
    console.log("Processing Information...");
    if (!information) throw new Error("No information available to process");
    console.log("Information Processed");

  } catch (error) {
    console.log("Error :", err.message);
  } finally {
    console.log("Cleanup: Clsoing database connection")
  }
}

processInformation("Swapnil is learning JS");


//  7. Creating Custom Error

// We can create our own new constructor error function instead of JS new Error function and use it for specific use cases

function ValidationError(message) {
  this.name = "validationError",
    this.nmessage = message;
  this.stack = new Error().stack;
}

ValidationError.prototype = Object.create(Error.prototype);

function validateCitizen(age) {
  if (age < 60) {
    throw new ValidationError("Your are not a senior citizen")
  }
  return "You are a senior citizen";
}

try {
  const message = validateCitizen(85);
  console.log(message)
} catch (error) {
  console.error(`${error.name}: ${error.message}`);
}


//  8. Self Assignment Operator ?=
// **** Not available currently

// let x;
// let y = 10;

// x ?= 20; // x is undefined, so x becomes 20;
// x ?= 30; // y is already 10, so y remains 10;


// console.log(x); //Output : 20
// console.log(y); //Output: 10

