// Fetch API

// -1. What is fetch() API and Syntax
// -2. Using async/await with fetch()
// -3. HTTP Methods
// -4. fetch() Usage: Getting Resources
// -5. fetch() Usage: Query Params
// -6. fetch() Usage: Creating Resource
// -7. fetch() Usage: Custom Headers
// -8. fetch() Usage: Updating an Enitre Resource
// -9. fetch() Usage: Updating a Part of the Resource
// -10.fetch() Usage: Deleting Resource
// -11. Creating a Request Object
// -12. Handling Response
// -13. Handling Errors
// -14. Cancelling a Request
//- 15. Tasks and Assignments


// -1. What is fetch() API and Syntax
// fetch() is an API provided by JavaScript, it is an interphase that hides the low level detail, low level complexity of a feature or use case and provides us the high level function, so thta we can use the high level functions to achieve whatever we want

// When it comes to API you have to remeber three terms
// URL/URI - is identifier or string representation of location where our resources are
// Request - As a client we want to do something with the resource, create or update the resource and for that we have to provide request to perform the operation,
// Response - Once we are done with operation the server has to let you know the operation is successfully completed or there is an Error.

//  Syntax fetch(URL, options) - whenever we call fetch fucntion we get a promise, whenever we get a promise we have to resolve the promise we do that by .then() once you resolve the promise by fetch we get a response object we get many for ex. it is a success response, or failure response, what you got part to the response, but we would be interested in the response object is the data.
// *Remember the json objects doesn't directly provides the data instead it again provides a promise, that we to handle the promise and once we handle the promise we get the actual data

// error handling : now there might be a situation where response might throw an error  or retrieving the data might throw an error so we need to handle the error

// fetch(URL, options)
//   .then(response => response.json())
//   .then(data => console.log(data))
//   .catch(error => console.error(error));

// -2. Using async/await with fetch()

// The above syntax is a bit verbose but we can make the sytax a bit better by using async/await

// we take response as a variable, response is coming by calling the fetch(URL, options) mehtod so we take the method and as it returns a promise we have to use await keyword in front of it.

// All the await operation has to be inside async function i.e. we have to put the code inside async function and can give any name

// async function fetchData(url) {
//   try {
//     const resposne = await fetch(url, options);
//     const data = await resposne.json();
//     console.log(data);

//   } catch (error) {
//     console.error(error);
//   }

// }

// fetchData('http://localhost:3000/posts');

// -3. HTTP Methods

// -4. fetch() Usage: Getting Resources

async function fetchPosts() {

  const API_URL = 'http://localhost:3000/posts';

  try {

    const response = await fetch(API_URL);
    const data = await response.json();
    console.log(data);

  } catch (error) {
    console.error(error);
  }

}

fetchPosts(); 