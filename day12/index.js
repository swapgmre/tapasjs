// let user = {
//   name: "swapnil",
//   age: 40,
//   "is admin": true
// };

// console.log(user.name) //swapnil
// console.log(user.age)// 40

// user.isSeniorCitizen = false;
// user["movie lover"] = true;

// console.log(user);

// console.log(user["is admin"]);

// user.age = 34;

// delete user["movie lover"];
// delete user.age;

// console.log(user);


// const someKey = "age";
// console.log(user[someKey])


// let car = prompt("Which is your fav car?");

// let favCars = {
//   [car]: 5
// }

// console.log(favCars);

// Constructor Function - constructor function is almost the same but the name should start with the capital letter

function Car(name, model) {
  this.name = name;
  this.model = model;
}

const bmwCar = new Car("BMW", "X3");
const audiCar = new Car("Audi", "A8")
console.log(bmwCar);
console.log(audiCar);

console.log(bmwCar instanceof Car)


const person = new Object();
person.name = "Swapnil";
person.age = "33";
console.log(person);

// this does not give what type or instance type of object as in construction function we saw it gave us Car as name of the object

// Factory function

function createUser(name, age) {
  return {
    name,
    age,
    greet() {
      console.log(this.name)
    }
  }
}

const user1 = createUser("Swapnil", 33);
const user2 = createUser("James", 35);
user1.name;
user1.age;
user1.greet();

console.log(user1);

// function inside and object are called methods

let profile = {
  name: "Swapnil",
  company: "ABC",
  message: function () {
    console.log(`${this.name} works at ${this.company}`)
  },
  address: {
    city: "Mumbai",
    pin: 400083,
    state: "Maharashtra",
    country: "India",
    greetings: function () {
      console.log("Welcome to India")
    }
  },
}


console.log(profile.address.country);
profile.address.greetings();
console.log(profile.name);
console.log(profile.company);

profile.message();

// key

console.log(profile.salary);

console.log("salary" in profile);

if (!profile.salary) {
  console.log("the salary property doesn't exist");
}


// walking through all the property in a loop
// for...in loop

for (let key in profile) {
  console.log(key); // key
  console.log(profile[key]); //value
}

// Object.keys

console.log(Object.keys(profile)); // gets all the keys in an array

// Object Reference

const fruit = { name: "mango" };
const oneMoreFruit = { name: "mango" };

console.log(fruit === oneMoreFruit);

// Static Methods

// Object.assign - copies all of the objects own properties from source object to a target object

const target = { p: 1, a: 2 };
const source = { a: 3, b: 5 };

const returnedObj = Object.assign(target, source);
console.log(returnedObj); // {p: 1, q: 2, a: 3, b: 5}

//  if we have same a as in above example there will be overridding
// {p: 1, a: 3, b: 5}

const obj = { name: "swapnil" };
const obj2 = Object.assign({}, obj);

console.log(obj2);

// it is shalow clonning


// deep clonnig

const obj3 = {
  a: 1,
  b: { c: 2 }
}

const obj4 = Object.assign({}, obj3);
console.log(obj4);
obj4.b.c = 3;
console.log(obj4.b.c); // 3
obj4.a = 100

console.log(obj3.b.c); // 3

// **Object.assign performs a shallow copy, meaning it copies the propertie's value from source to target, but dealing with nested object, object.assign copies the references of those nested object rather than creating a new copy


const obj5 = structuredClone(obj3);

obj5.a = 300;
obj5.b.c = 30;

console.log(obj5.a); //300
console.log(obj3.a);// 1


console.log(obj5.b.c); // 30
console.log(obj3.b.c); // 3

// Object.entries - converts objec to an array

const myObj = {
  a: "swapnil",
  b: 33,
}

const myArr = Object.entries(myObj);
console.log(myArr);

const entries = new Map([
  ["foo", "bar"],
  ["buz", 42]
]);

// array like structure converting to an Object

const objEntries = Object.fromEntries(entries);
console.log(objEntries);

// freeze - gives us immutablity while handling objects

// for example we want to create an object read-only

const emp = {
  sal: 100
}

Object.freeze(emp);

emp.sal = 200;

console.log(emp);

// Object.isFrozen

console.log(Object.isFrozen(emp))

// Difference between freeze and seal is we can only modify the value of existing element whereas in freeze we cannot modify, delete, add elements

const dept = {
  name: "finance"
}

Object.seal(dept);
dept.address = "Mumbai";
delete dept.name;

dept.name = "HR";
console.log(dept);

console.log(Object.hasOwn(dept, "address"));