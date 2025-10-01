function outer() {
  let x = 10;

  return function inner() {
    console.log(x)
  }

}

const func = outer();
console.log(func());


// 
function outerCount() {
  let count = 0;

  return function innerCount() {
    count++;
    console.log(count);
  }
}

const retVal = outerCount();
retVal(); // 1
retVal(); // 2
retVal(); // 3

// Why the op is like above, it is because the innerCount function still holds the reference to the count variable from outer lexical scope


// Data Encapsulation - You don't expose the private variables or private data to the outer world, if they have to access the private data they will be always accessign it thorugh some methods or functions, it means we expose the functionality  but not those variables which take part in that functionality

// ex Banking system

function createBankAccount(initialBalance) {

  let balance = initialBalance;

  return {
    deposit: (amount) => {
      balance = balance + amount;
      console.log(`Deposited, ${amount}, Current Balance, ${balance}`);
    },

    withdraw: (amount) => {

      if (amount > balance) {
        console.warn("Insufficient fund")
      } else {
        balance = balance - amount;
        console.log(`Withdrwan, ${amount}, Current Balance, ${balance}`)
      }
    },

    checkBalance: () => {
      console.log("Current Balance ", balance)
    }
  }

}

const swapnilAccount = createBankAccount(100);

console.log(swapnilAccount.deposit(300));//400

console.log(swapnilAccount.withdraw(50)); //350
console.log(swapnilAccount.withdraw(20)); //330
console.log(swapnilAccount.withdraw(50)); //280
console.log(swapnilAccount.withdraw(150)); //130

console.log(swapnilAccount.checkBalance());


function dealingWithBigData() {
  let bigData = new Array(10000000).fill("*");

  return function () {
    console.log(bigData[3]);
  }
}

const variable12 = dealingWithBigData();

console.log(variable12());

// Advantages
// 1. You can keep the variables private without exposing them.
// 2. You can stop variable pollution.
// 3. You can create a function factory.
// 4. You can keep a variable alive between multiple calls


function timer() {
  let secs = 0;

  return function () {
    secs++;
    console.log("elapsed seconds", secs)
  }

}

const timerInstance = timer();
timerInstance();
timerInstance();
timerInstance();
timerInstance();

// Closure in Event Handler

function setupButton() {
  let clickCount = 0;

  document.getElementById("myButton").addEventListener("click", function () {
    clickCount++;
    console.log(`Button clicked ${clickCount} times`);
  });
}

setupButton();