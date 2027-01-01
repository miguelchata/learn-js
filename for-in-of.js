// Using for in and for of
const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let num of arr) {
  console.log(num);
}

const obj = { a: 1, b: 2, c: 3 };
for (let key in obj) {
  console.log(key, obj[key]);
}
