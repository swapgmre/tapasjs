console.log("Promises");

// - What is a Promise in JavaScript
// - Callback to Promise
// - Understanding Promise State
// - How promises are resolved and rejected
// - Handling Promises
// - Promise Chain
// - Handling Multiple Promises
// - That PizzaHub App
// - Tasks and Assignments

// Consumer - Service example
// Scenario 01:

// Consumer ----> Request -----> Service
// Consumer <---- Request <----- Service

//  As a consumer we want to get some services, for that purporse we request something from the services and once the service is available it gets back to consumer in the form of response

// Scenario 02:
// We send a request but we don't get any response or we get an error

//  What is promise ?
//  Imagine it as a placeholder for a value that may not be available to us immediatley, and if the value is available as a response we get the proper notification of it.
//  A mechanism to get whether a successful response or there is an error in the response



// Q) How to create Promise in JS?
// O) Why does the "Promise" contructor function exists?
// Constructor function exits so that we can create different instances of that paticular type.

// let promise = new Promise(function (resolve, reject) {


// });

// Executor function
// resolve and reject are functions given to use by JS and are call back function
// both resolve and reject are never called in subsequent manner we will either be calling resolve or reject or conditional calling resolve and reject
// function(resolve, reject) {
//   // logic goes here
//   resolve()
//   reject()
//   resolve()

// }

// state -
// pending: Intially when the executor function starts the execution.
// fullfilled: When the promise is resolved
// and rejected: When the promise is rejected

//  result
// undefined : intially when the state value if pending
// value : When resolve(value) is called
// error: When reject(error) is called


// **** - How promises are resolved and rejected

// let promise1 = new Promise(function (resolve, reject) {
//   resolve("Hey, I am done");
// });


// let promise2 = new Promise(function (resolve, reject) {
//   reject("Something is not right!!");
// });

// let anotherPromise = new Promise(function (resolve, reject) {
//   resolve("I am surely going to get resolved!!");

//   reject(new Error("Will this be ignored?")); //ignored

//   resolve("Ignored?"); //ignored

// })

// .then() - shpuld be called on promise Object to  handle result or an error, mostly it is used to handle result
// It accepts two paramters 1) resolved result and 2) rejected error

// let loading = false;
// const promise = new Promise(function (resolve, reject) {

//   loading = true;
//   // Make a Network Call(API Call/ IO operation)
//   reject("I am rejected...")

// });

// promise.then((result) => {
//   console.log(result)
// }).catch((error) => {
//   console.error(error);
// }).finally(() => {
//   loading = false;
// });

// if we want to handle rejection of the promise then we use first paramter as null

// finally will be called irrespective of wheter the promise is called or rejected

// .catch()




// - Promise Chain

// Rule 1: Every promise gives you a .then() handler method. Every rejected promise gives you a .catch() handler

// Rule 2 : You can do mainly three valuable things from the .then() method. You can return another promise(for async operation).You can return any other value from a synchronous operation. Lastly, you can throw an error.

// Return a promise from the .then() handler

// Create a Promise

// let getUser = new Promise(function (resolve, reject) {
//   const user = {
//     name: 'John Doe',
//     email: 'jdoe@email.com',
//     password: 'jdoe.password',
//     permissions: ['db', 'dev']
//   };
//   resolve(user);
// });

// getUser.then(function (user) {
//   console.log(`Got user ${user.name}`);

//   return new Promise(function (resolve, reject) {
//     setTimeout(function () {
//       resolve('Bangalore')
//     }, 2000)

//   })

// }).then((address) => { console.log(`User address is ${address}`) });

// // Return a simple value from the .then() handler

// getUser.then(function (user) {
//   console.log(`Got user ${user.name}`);
//   return user.email;
// })
//   .then(function (email) {
//     console.log(`User email id ${email}`);
//   });

// // Throw an error from the .then() handler

// getUser
//   .then((user) => {
//     if (!user.permissions.includes("hr")) {
//       throw new Error("You are not allowed to access the HR module")
//     }
//     return user.email;
//   })
//   .then((email) => {
//     console.log(`User email is ${email}`)
//   })
//   .catch((error) => {
//     console.error(error)
//   });


// Rule 3 : You can rethrow from the .catch() handler to handle the error later. In this case, the control will go to the next closest .catch() handler.

// let promise401 = new Promise((resolve, reject) => {

//   reject(401)

// });

// promise401.catch((error) => {
//   console.log(error);
//   if (error === 401) {
//     console.log("Rethrowing 401");
//     throw error;
//   } else {
//     // Do Something
//   }
// })
//   .then((result) => {
//     console.log(result);
//   })
//   .catch((error) => {
//     console.log(`handling ${error} here`)
//   })

// Rule 4 - Unlike .then() and .catch(), the .finally() handler doesn't process the result value or error. It just passes the result as is to the next handler.

// Creating a Promise

// let promiseFinally = new Promise((resolve, reject) => {
//   resolve(`Testing Finally.`)
// })


// promiseFinally.finally(() => {
//   console.log("Running finally...");
// })
//   .then((result) => {
//     console.log(result);
//   })


// Rule 5 - Calling the .then() handler method multiple times on a single promise is NOT chaining

// promise
//   .then((result) => {
//     // Do something
//     return 101;
//   })
//   .then((result) => {
//     // result // 101
//     // throw error
//   })
//   .catch((error) => {

//   })

// ex:01

// Create a Promise
// let promise = new Promise(function (resolve, reject) {
//   resolve(10);
// });

//  Calling the .then() method multiple times
//  on a single promise - It's not a chain

// promise.then(function (value) {
//   value++;
//   return value;
// });
// promise.then(function (value) {
//   value = value + 10;
//   return value;
// });
// promise.then(function (value) {
//   value = value + 20;
//   console.log(value);
//   return value;
// })
// In the above example we create instances of new promise which is different from promise chain

// let promise = new Promise(function (resolve, reject) {
//   resolve(10);
// });

// Calling the .then() method multiple times
// on a single promise - It's not a chain

// promise.then(function (value) {
//   value++;
//   return value;
// })
//   .then(function (value) {
//     value = value + 10;
//     return value;
//   })
//   .then(function (value) {
//     value = value + 20;
//     console.log(value);
//     return value;
//   });


// Handle Muliple Promises

// promise.all([promises]) - takes an array of promises as an input and waits for all the promises to resolve and it returns array of promise results


const BULBASAUR_POKEMONS_URL = 'https://pokeapi.co/api/v2/pokemon/bulbasaur';

const RATICATE_POKEMONS_URL = 'https://pokeapi.co/api/v2/pokemon/raticate';

const KAKUNA_POKEMONS_URL = 'https://pokeapi.co/api/v2/pokemon/kakuna';


let promise_1 = getPromise(BULBASAUR_POKEMONS_URL);
let promise_2 = getPromise(RATICATE_POKEMONS_URL);
let promise_3 = getPromise(KAKUNA_POKEMONS_URL);

/* Promise.all([promise_1, promise_2, promise_3])
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.error(error);
  })
*/

/*
Promise.any([promise_1, promise_2, promise_3])
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.error(error);
  }) */

// difference between promise.all and promise.any is that promise.all waits for all promises to be executed in the array and returns the value and in promise.any returns the value which is executed first and returns the value it does not wait for other promises

//  settling a promise = fulfilling(resolve)  or rejecting

// Incase of Promise.allSettled even if one them rejects all others are ignored if all are rejected or if few are rejected we get output of the rejected promise
/*
Promise.allSettled([promise_1, promise_2, promise_3])
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.error(error);
  }) */

// Promise.race - it waits for the quickest promise to settle and returns the result or the error

Promise.race([promise_1, promise_2, promise_3])
  .then((result) => {
    console.log((result));
  })
  .catch((error) => {
    console.error(`An error ${error} occured`);
  });

// Promise.resolve() is same as
//   let promise = new Promise(resolve => resolve(value));

// Promise.reject() is same as
//   let promise = new Promise((resolve, reject) => reject(error));


//  How to Cancel a Promise