// - Promises: What are the problems?
// - Promise to await
// - async function
// - async/await together
// - Does await make things synchronous
// - Error Handling with async/await
// - Project example
// - Top Level await
// - Multiple async/await
//  - PizzaHub example with async and await
// - Tasks and assignments

const promise = new Promise(function (resolve, reject) {
  setTimeout(() => {
    resolve("I am a promise");
  }, 1000)
});

promise.then((x) => console.log(x));


// syntax

async function foo() {
  return Promise.resolve(101);
}


async function tacklePromise() {
  const result = await foo()
  console.log(result);
}

tacklePromise();
console.log(tacklePromise());