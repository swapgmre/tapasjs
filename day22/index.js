// console.log("Async JavaScript - Callback");

// JS is synchronous by default - i.e it performs one task at a time - it executes one line at a time

// console.log("Start"); // Synchronous
// setTimeout(() => {
//   console.log("Waiting Done!"); //Asynchronous
// }, 2000)
// console.log("End");

// Multiple ways we can achieve asynchronousness in JavaScript
// - Callback -Callback is a fn that is passed as an argument to another function. Buy, Why will I pass a fn as an argument to another fn.

// We call it call back fn because the fn we passed as an argument to another fn it calling purpose is to callback sometime later based on certain condition


// function fn(arg) {
//   arg();
// }

// fn(function () {
//   console.log("hello!")
// })


// ex 2
// function greet(name, callback) {
//   console.log(`Hi ${name}`);
//   setTimeout(() => {
//     callback();
//   }, 2000)
//   console.log("I am still hanging here");
// }

// function sayBye() {
//   console.log("Bye");
// }

// greet("Swapnil", sayBye);

// Callback is a great mechanism to handle the result of an asynchronous operation

//  to handle the outcome of the asynchronous operation if it was failure or success, is where the callback fn is useful

const storeEL = document.getElementById("store");
const orderDetailsEL = document.getElementById("order-details");
const addOnEL = document.getElementById("add-on");
const orderEL = document.getElementById("order");




function orderPizza(type, name) {

  // Query the pizzahub for a store

  storeEL.textContent = `Locating Store....`;

  query(`api/pizzahub/`, function (result, error) {
    if (!error) {
      let shopId = result[0];
      console.log(shopId);
      storeEL.textContent = `Located Store: ${shopId}`;

      // Get the store and query pizzas
      orderDetailsEL.textContent = `Loading Order....`
      query(`api/pizzahub/pizzas/${shopId}`, function (result, error) {
        if (!error) {
          let pizzas = result;

          // Find if my pizza is available
          let myPizza = pizzas.find((pizza) => {
            return pizza.type === type && pizza.name === name;
          });
          console.log(myPizza);
          orderDetailsEL.textContent = `You have ordered for ${myPizza.type}- ${myPizza.name}`
          // Check for the free beverages

          addOnEL.textContent = ` Checking for Add-Ons...`

          query(`api/pizzahub/beverages/${myPizza.id}`, function (result, error) {
            if (!error) {
              let beverage = result[0];
              console.log(beverage);
              addOnEL.textContent = `We have added an add-on ${beverage.name}`
              // Prepare an Order 
              orderEL.textContent = `Preparing your order....`
              query(`api/order`, function (result, error) {
                if (!error) {
                  console.log(`Your order of ${type}-${name} with ${beverage.name} has been placed`);

                  orderEL.textContent = `Your order of ${type}-${name} with ${beverage.name} has been placed at ${new Date(result.createdAt)}`;
                } else {
                  console.log(`No pizza for you today!!!`)
                }
              }, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                  pizzaId: myPizza.id,
                  beverageId: beverage.id
                })
              })

            }
          })
        }
      })

    }

  })

}

document.getElementById("order-btn").addEventListener("click", function () {
  const pizzaType = document.getElementById("pizza-type").value.trim();
  const pizzaName = document.getElementById("pizza-name").value.trim();

  if (!pizzaType || !pizzaName) {
    alert("Please enter both type and name of the pizza");
    return;
  }
  orderPizza(pizzaType, pizzaName);
})





// - Promises
// - async/await keywords
// - Event Loop