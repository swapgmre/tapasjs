// Promises in JavaScript
//  Ques 1 - What's the output?
/*
console.log("start");

const promise1 = new Promise((resolve, reject) => {
  console.log(1);
  resolve(2);
});

promise1.then((res) => {
  console.log(res);
});

console.log("end")
*/
// start
// 1
// end
// 2

// Ques 2
/*console.log("start");

const promise1 = new Promise((resolve, reject) => {
  console.log(1);
  resolve(2);
  console.log(3);
});

promise1.then((res) => {
  console.log(res);
});

console.log("end"); */

/**
 * start
 * 1
 * 3
 * end
 * 2
*/


// Ques 3
/*
console.log("start");

const promise1 = new Promise((resolve, reject) => {
  console.log(1);
  console.log(3);
});

promise1.then((res) => {
  console.log("Result:" + res);
});

console.log("end");
 */
/**
 * start
 * 1
 * 3
 * end
 */

// *** in the above example since there is nothing to resolve the JS exectuion will not go to the code block promise1.then

// ques 4
/*
console.log("start");

const fn = () =>
  new Promise((resolve, reject) => {
    console.log(1);
    resolve("success");
  });

console.log("middle");

fn.then((res) => {
  console.log(res);
});

console.log("end"); */

/**
 * start
 * middle
 * 1
 * end
 * success
 *   */


// promise chaining
/*
function job() {
  return new Promise(function (resolve, reject) {
    reject();
  })
}

let promise = job();

promise.
  then(function () {
    console.log("Success 1");
  })
  .then(function () {
    console.log("Success 2");
  })
  .then(function () {
    console.log("Success 3")
  })
  .catch(function () {
    console.log("Error 1")
  })
  .then(function () {
    console.log("Success 4")
  });
*/
/**
 * Error 1
 * Success 4
*/

function job(state) {
  return new Promise(function (resolve, reject) {
    if (state) {
      resolve("success");
    } else {
      reject("error");
    }
  })
}

let promise = job(true);

promise.
  then(function (data) {
    console.log(data);
    return job(false);
  })
  .catch(function (error) {
    console.log(error);

    return "Error caught";
  })
  .then(function (data) {
    console.log(data);

    return job(true);
  })
  .catch(function (error) {
    console.log(error);
  })

