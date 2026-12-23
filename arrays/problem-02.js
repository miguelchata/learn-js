const inventory = [12, 0, 5, 8, 0, 20, 3, 0, 15];

const outOfStock = inventory.filter((num) => num == 0);
console.log(outOfStock);

const lessFive = inventory.filter((num) => num < 5);
console.log(lessFive);

const productsOutOfStock = outOfStock.length;
console.log(productsOutOfStock);

const hasHighStock = inventory.some((quantity) => quantity > 15);
console.log(hasHighStock);

const allInStock = inventory.every((quantity) => quantity > 0);
console.log(allInStock);

const increase10 = inventory.map((num) => num * 0.1);
console.log(increase10);
