// You no need to learn this method now. We will leaern it deeper in the future sessions.
function query(endpoint, callback, options) {
  fetch(`http://localhost:3000/${endpoint}`, options)
    .then(function (response) {
      return response.json();
    })
    .then(function (json) {
      setTimeout(() => {
        callback(json, null); // Pass null for error
      }, 2000);
    })
    .catch(function (err) {
      callback(null, err); // Pass error in second argument
    });
}