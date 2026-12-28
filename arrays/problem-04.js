const purchases = [
  { customer: "Ana", product: "Laptop", price: 1200 },
  { customer: "Carlos", product: "Mouse", price: 25 },
  { customer: "Ana", product: "Keyboard", price: 80 },
  { customer: "Maria", product: "Monitor", price: 350 },
  { customer: "Carlos", product: "Laptop", price: 1100 },
  { customer: "Ana", product: "Mouse", price: 30 },
];

const byAnna = purchases.filter((value) => {
  return value.customer === "Ana";
});
console.log(byAnna);

const more100 = purchases.filter((value) => value.price > 100);
console.log(more100);

const spendAnna = purchases.reduce((acc, value) => {
  if (value.customer === "Ana") acc += value.price;

  return acc;
}, 0);
console.log(spendAnna);

const mostExpensive = Math.min(...purchases.map((value) => value.price));
console.log(mostExpensive);

const onlyNames = purchases.map((value) => value.product);
console.log(onlyNames);

const someLaptop = purchases.some((value) => value.product === "Laptop");
console.log(someLaptop);

const byCustomer = purchases.reduce((acc, value) => {
  if (!acc[value.customer]) acc[value.customer] = 0;

  acc[value.customer]++;

  return acc;
}, {});
console.log(byCustomer);
