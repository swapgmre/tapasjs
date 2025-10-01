// Array and methods

// const mixedArray = [100, true, "Swapnil", {}];

// index = The position of an element in the array  is known as its index
// index starts with 0
// index end with length-1;

// const salad = ["cucumber", "carrot", "tommato", "corn", "onion", "lettuce"];

//  contstructor

// function Car(model) {
//   this.model = model;
// }

// const bmwCar = new Car("BMW X1");
// console.log(bmwCar);

// Creating an array with array constructor

// const saladNew = new Array("cucumber", "carrot", "tommato", "corn", "onion", "lettuce");

// console.log(salad);
// console.log(saladNew);

// console.log(salad === saladNew); //false - though they look same but they are not same as they are stored in different memory space

// const two = new Array(2);
// console.log(two); // creates array with two empty elements [empty * 2] remeber it does not gives us [2];

// const newTwo = new Array(1, 2);
// console.log(newTwo); // gives  [1, 2]

// How to get Elements from an array in JS ?

// const element = array[index]

// console.log(salad[0]); //cucumber
// console.log(salad[3]); //corn

// retrieving elements of an array using loop

// for (let i = 0; i <= salad.length - 1; i++) {
//   console.log(`Element at index ${i} is ${salad[i]}`);
// }

// How to add elements to an array?
// push() - gets added at the end - it changes the source array itself
// const ret = salad.push("peanuts");
// console.log(ret);// 7 - returns the number of elements currently in the array
// console.log(salad);

// unshift() - insert the element at the start of an array - changes the source array itself

// const unshiftRet = salad.unshift("potato");
// console.log(unshiftRet);//8
// console.log(salad);

// How to remove elements from an array
// pop() - it removes element from last or back of an array and gives the element - modifies the original array
// console.log(salad);
// const popRet = salad.pop();
// console.log(popRet);
// console.log(salad);

// shift() - removes element from the beinging of the array
// console.log(salad);
// const shiftRet = salad.shift();
// console.log(shiftRet);
// console.log(salad);

// How to copy and clone and array in JavaScript
// slice - copy or clone array to a new array using slice
// slice method does not mutate the source array -
// slice returns a shalow copy of an array - it is immutable and does not modify original array
// const saladCopy = salad.slice();
// console.log("Salad before Copy", salad);
// console.log("Salad after copy", saladCopy);
// console.log(salad === saladCopy); //false

// How to determine if a value is an Array in JS ?

// Array.isArray(["cucumber", "carrot", "tommato", "corn", "onion", "lettuce"]); //true
// Array.isArray("tommato"); //false
// Array.isArray({ 'tomato': "tomato" }); // false
// Array.isArray([]);

// const arr = [1, 2, 3, 4];
// Array.isArray(arr);

// Array Destructuring in JavaScript
// - How to Assign a Default Value to a variable
// - How to Skip a Value in an Array
// - Nested Array Destructuring in JS ?

// const a = salad[2];
// const b = salad[0];
// const c = salad[1];

// const [a, b, c] = ["cucumber", "carrot", "tommato"];
// console.log(a, b, c);

// How to Assign a Default Value to a variable
// const [tomato, mushroom = "🍄"] = ["🍅"];
// console.log(tomato);
// console.log(mushroom);

// Only wan to extract  tomato and carrot
// const [tomato, , carrot] = ["🍅", "🍄", "🥕"];
// console.log(tomato);
// console.log(carrot);

// Nested Array

// [1, 2, [4, [6, 8, ['q']]]]

// let fruits = ['🍋', '🍍', '🍌', '🍉', ['🍅', '🍄', '🥕']];

// const veg = fruits[4]; //['🍅', '🍄', '🥕']
// const carrot1 = veg[2]; // '🥕'
// // or
// fruits[4][2]; //

// Destructuring Nested Arrays

// let [, , , , [, carrot2]] = ['🍋', '🍍', '🍌', '🍉', ['🍅', '🍄', '🥕']];

// How to use the Rest Parameter in JS ?

// Rest parameter is used for destructuring and Spread

// For rest parameter the ... appears on the left side of the destructuring syntax and when we use spread operator it appears on the right side of the destructuring operator

// ex with rest parameter

// const [lemon, pineapple, ...rest] = ['🍋', '🍍', '🍌', '🍉', '🍅', '🍄', '🥕']

// console.log(rest); //['🍌', '🍉', '🍅', '🍄', '🥕']

// spread operaotr will come towards the value - with spread operator you can create a clone or copy of an existing array

// const mySalad = ['🍋', '🍍', '🍌', '🍉', '🍅', '🍄', '🥕'];
// const mySaladCopy = [...mySalad];

// console.log(mySaladCopy);

// console.log(mySalad === mySaladCopy); //false


// How to use the Spread Operator in JS ?


// Destructuring Use Cases in JavaScript ?
// - How to Swap Values with Destructuring ?
// let first = "😄";
// let second = "😔";

// [first, second] = [second, first];

// console.log(firsy); //😔
// console.log(second); // 😄

// usign const we cannot reassign it we are using const


// - How to Merge Arrays ?
// Merge

// const emotion = ['😔', '😄'];
// const veggies = ['🍌', ' 🥭', '🌽', '🌵'];

// const emotionalVeggies = [...emotion, ...veggies];

// console.log(emotionalVeggies);

// The length property

// const arr1 = [11, 12, 13, 14];
// const arr2 = new Array(7);

// console.log(arr1.length); // 4
// console.log(arr2.length); // 7

// How many values can a array hold

// 2 ** 32 -1 // 4294967295

// arr1.length = 3;  //last element will be removied automatically
// console.log(arr1.length) // [11, 12, 13]

// if we set arrays length to  2 ** 32

// arr1.length = 2 ** 32;
// console.log(arr1.length) // Uncaught RangeError: Falied to set the 'ength' property on 'Array' : Invalid array length

// Simialry if we assign it o -ve number it is going to give us same

// arr1.length = -1;

// arr1.length = 0; // if we want to set lenth of array as 0

// arr1.length = 9;
// console.log(arr1); // first four elements will be retained and 5 will be filled with empty slots but length is 9

// JavaScript Array Methods
// - How to create, remove, update, and access Arrays in Javascript ?
// - concat () - merges one or more arrays and returns the merged array

// const firstArr = [1, 2, 3];
// const secondArr = [4, 5, 6];
// const thirdArr = [7, 8, 9]

// const mergedArr = firstArr.concat(secondArr, thirdArr);
// console.log(mergedArr); // [1, 2, 3, 4, 5, 6, 7, 8, 9]

// console.log(firstArr); //[1, 2, 3];
// console.log(secondArr); // [4, 5, 6];
// console.log(thirdArr); // [7, 8, 9]

// the original arrays remain unchanged

// We can concat multiple arrays
// (array.concat(arr1, arr2,...,...,arrN));


// join() - join methods joins all the elements of an array using a separator and ultimately returns a string
// default separator the join() method use is comma

// const numArr = [1, 2, 3, 4];
// const joined = numArr.join();
// console.log(joined); // 1, 2 , 3, 4

// [].join() // retuns "" i.e empty string


// fill() - helps you to fill an array with a static value. we can change all the element of an element with a static value or we can select few values that we want to change with a static value

// **** unlike the concat method, the fill method mutates the array it changes the original array

const colors = ['red', 'violet', 'blue', 'green'];

// colors.fill("pink");// this changes the whole array with pink

// changing with specific index
colors.fill("pink", 1, 3); //['red', 'pink', 'pink', 'green']

// first is the element we have to input in the array, second is the index where we wan to start and third is the length till where we  want. The last value is always the arrays length

console.log(colors);



// includes () - determines the presence of an element in an array if the element present it wll return true or if not will return false

const names = ['tom', 'bob', 'alex', 'john'];
console.log(names.includes('tom'));
console.log(names.includes('july'));


// indexOf() - used to know the index position of an element in an array, it returns the index position of first occurence of that  element in an array.

// const wildCats = ["lion", "tiger", "leopard", "cheetah"];

// wildCats.indexOf('tiger'); // 1
// wildCats.indexOf('dolphin'); // -1 gives -1 when the element is not found

//lastIndexOf - helps find index of the last  occurence of that element


const wildCats = ["lion", "tiger", "leopard", "lion"];

// wildCats.lastIndexOf('lion');// 3

// reverse () -
// console.log(wildCats.reverse()); //['lion', 'leopard', 'tiger', 'lion']

// mutates the original array

// sort() - it sort's the element of an array. The default sort converts each of the elements of array to strings and then sorts them

// default order is ascending.

console.log("After default sorting", wildCats.sort());

const artists = [
  'John White Abbott', 'Leonardo da Vinci', 'Charles Aubrey', 'Anna Atkins', 'Barent Avercamp'
];

console.log("Default sorting of artists array", artists.sort()); // ['Anna Atkins', 'Barent Avercamp', 'Charles Aubrey', 'John White Abbott', 'Leonardo da Vinci']

// If we want to change the order of the sorting or we wan't to sort soenthing which is non string we have to write something called as comparator function - it will be our own business logic - we will compare each of the element either we will push them up or push them down and we can sort that as parameter to the sort function

artists.sort(function (a, b) {
  return a === b ? 0 : a > b ? - 1 : 1
});

console.log("Descending order sorting", artists);

const ages = [2, 1000, 10, 3, 23, 12, 30, 21];

console.log("age with default sorting", ages.sort()); //[10, 1000, 12, 2, 21, 23, 3, 30]

// the above number array is sorted, what happens is javascript converts the number to strings and then it sorts in ascending in default

// to fix this we use the comparator oeprator

console.log("Default sorting of age ", ages.sort(function (a, b) {
  return a === b ? 0 : a > b ? - 1 : 1
})); //[1000, 30, 23, 21, 12, 10, 3, 2]

// for ascending sorting changet he 1 and - 1 in comapraotr function

console.log("Ascending ", ages.sort(function (a, b) {
  return a === b ? 0 : a > b ? 1 : -1
})); // [2, 3, 10, 12, 21, 23, 30, 1000]

// splice(start, deleteCount, item1, item2) - The purpose of splice method is to delete elements from an array, add and element to an array, also modify an array

// start is the zero based index at which we will start changing the array
// deleteCount will be an integer number - that will indicate how many elements you want to delete from this array starting from the start position.If delete count is -ve or zero so none of the elements will be removed
// After deleteCount if we have more elements (here the items) this are the elements which are going to get added to array beigning from the start index
//  splice always returns the array containing the deleted item

const players = ['tom', 'alex', 'bob'];

// console.log(players.splice(0, 1)); // ['tom']
console.log(players.splice(0, 1, "john")); // ['tom']
console.log(players);//['john', 'alex', 'bob']

players.splice(1, 0, 'zack');
console.log(players); // ['john', 'zack', 'alex', 'bob']

// **** slice: Copies an array or a part of it.
// **** splice:Mutates the array to remove/replace/add elements.

// splice() mutates an array, but slice doesn't


// at() - helpes retrieve elements both from +ve and -ve index

const junkFood = ["🍔", "🍿", "🍟", "🍕", "🍰", "🌮", "🥪", "🥖"];

junkFood.at(0); //🍔

junkFood.at(3); // 🍕

junkFood.at(-1); //🥖

junkFood.at(5); // 🍕

junkFood.at(10) // undefined

// copyWithin(target, start, end) - it basically copies part of an array to another location in the same array
// target is an index at which copyWithin will start copying the elements
// copies part of an array to another location in the same array
// *** end is optional parameter where we will ending the copy
const numArray = [1, 2, 3, 4, 5, 6, 7];
numArray.copyWithin(0, 3, 6);
console.log(numArray); // [4, 5, 6, 4, 5, 6, 7];

const numArray1 = [1, 2, 3, 4, 5, 6, 7];
numArray1.copyWithin(0, 4);
console.log(numArray1); //[5, 6, 7, 4, 5, 6, 7]



// flat() -
{
  const arr1 = [0, 1, 2, [3, 4]];

  console.log(arr1.flat()); //[0, 1, 2, 3, 4];


  const arr2 = [0, 1, [2, [3, [4, 5]]]];

  console.log(arr2.flat(Infinity)); //[0, 1, 2, 3, 4, 5]

}



// Grouping elements in Array
// grouping
{
  const employees = [
    { name: "Bob", dept: "Engineering", salary: 5000 },
    { name: "Alex", dept: "HR", salary: 3000 },
    { name: "Ravi", dept: "Engineering", salary: 7000 },
    { name: "John", dept: "Engineering", salary: 1000 },
    { name: "Tom", dept: "Sales", salary: 6000 },
  ];

  const groupedByDept = Object.groupBy(employees, ({ dept }) => dept);

  console.log(groupedByDept);

  const groupedByMoreThan5000 = Object.groupBy(employees, ({ salary }) => {
    return salary >= 5000 ? "More than 5k" : "Less than 5k"
  });

  console.log(groupedByMoreThan5000);

}


// Static array mehtods in JS
//  -The array-like
//  the Array.from() array method
//  the Array.fromAsync() array method
// The Array.of() array method


// - Immutability - this methods do not mutate the original or source array
//   - toReversed()
const items = [1, 2, 3];

const reversedItems = items.toReversed();

console.log(reversedItems); // [3, 2, 1]
console.log(items); //[1, 2, 3]



//   - toSorted()

const months = ["Mar", "Jan", "Feb", "Dec"];
const sortedMonths = months.toSorted();

console.log(sortedMonths); //['Dec', 'Feb', 'Jan', 'Mar']
console.log(months); // ['Mar', 'Jan', 'Feb', 'Dec']

//   - toSpliced()
const months2 = ["Jan", "Mar", "Apr", "May"];
const monthsToSpliced = months2.toSpliced(1, 0, "Feb");

console.log("Spliced Array", monthsToSpliced); // ['Jan', 'Feb', 'Mar', 'Apr', 'May']
console.log("Original Array", months2); // ['Jan', 'Mar', 'Apr', 'May']


//   - with()  - not to confuse with "with" keyword

const numbers = [1, 2, 3, 4, 5];

// numbers[2] = 6; // with this we have actually mutated the array directly

console.log(numbers);

const newArray = numbers.with(2, 6);

console.log(newArray); // [1, 2, 6, 4, 5]
console.log(numbers); // [1, 2, 3, 4, 5]

// numbers[-2] = 8 // undefined 
// console.log(numbers);//[1, 2, 3, 4, 5, -2: 8]

const anotherArray = numbers.with(-2, 8);

console.log(anotherArray); // [1, 2, 3, 8, 5]


// with (index, value); // when the index is -ve it stars counting from backward and when it is +ve from front and the value with which we want to replace

