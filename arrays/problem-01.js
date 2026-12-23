const cart = ["Laptop", "Mouse", "Keyboard", "Mouse", "Monitor"];

let insertLast = cart.push("Batery");
console.log(insertLast);

let deleteLast = cart.pop();
console.log(deleteLast);

let deleteFirst = cart.shift();
console.log(deleteFirst);

let insertFirst = cart.unshift("Speaker");
console.log(insertFirst);

let isThere = cart.includes("Monitor");
console.log(isThere);

let isInIndex = cart.indexOf("Mouse");
console.log(isInIndex);

let portion = cart.slice(1, 3);
console.log(portion);

let remove = cart.splice(isInIndex, 1);
console.log(remove);

console.log(cart);
