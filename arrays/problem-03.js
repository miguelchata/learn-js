const transactions = [120, 45, 300, 80, 150, 20, 450, 75, 200, 30];

const total = transactions.reduce((sum, value) => {
  return sum + value;
}, 0);
console.log(total);

const average = Math.round((total / transactions.length) * 100) / 100;
console.log(average);

const more100 = transactions.filter((value) => value > 100);
more100.push(500);
console.log(more100);

const less100 = transactions.filter((value) => value <= 100);
console.log(less100);

const largest = Math.max(...transactions);
console.log(largest);

const atLeast400 = transactions.some((value) => value > 400);
console.log(atLeast400);

console.log(transactions);
