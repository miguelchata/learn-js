const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    // reject("This is error");
    resolve(100);
  }, 2000);
});

// promise
//   .then((value) => {
//     if (value < 100) {
//       return Promise.resolve("Ok is less than 100!");
//     } else {
//       return Promise.reject("Wrong is not less than 100!");
//     }
//   })
//   .then((value2) => {
//     console.log("Then 2: ", value2);
//   })
//   .catch((error) => {
//     console.log("Catch error: ", error);
//   })
//   .finally(() => {
//     console.log("Finally!");
//   });

// console.log(promise);

// all and race
const p1 = Promise.reject(7);
const p2 = 77;
const p3 = new Promise((resolve, reject) => {
  setTimeout(resolve, 1000, "hello time");
});

// resolve all if catch one reject or more
// Promise.all([p1, p2, p3])
//   .then((values) => {
//     console.log("All", values);
//   })
//   .catch((error) => {
//     console.log("all Error: ", error);
//   });

// one resolve or reject done
// Promise.race([p1, p2, p3])
//   .then((value) => {
//     console.log("Race: ", value);
//   })
//   .catch((error) => {
//     console.log("Race error: ", error);
//   });

// one by one
// Promise.any([p1, p2, p3])
//   .then((value) => {
//     console.log("Any value: ", value);
//   })
//   .catch((error) => {
//     console.log("Any error: ", error);
//   });

// return solved with status
// Promise.allSettled([p1, p2, p3])
//   .then((value) => {
//     console.log("Settled values: ", value);
//   })
//   .catch((error) => {
//     console.log("Settled error: ", error);
//   });

// with data, arrayBuffer, blob, json, text
const url = "https://jsonplaceholder.typicode.com/todos/1";

fetch(url)
  .then((res) => res.json())
  .then((res) => console.log("Fetch: ", res));
