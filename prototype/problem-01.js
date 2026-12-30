function BankAccount(owner, balance, accountNumber) {
  this.owner = owner;
  this.balance = balance;
  this.accountNumber = accountNumber;
}

BankAccount.prototype.deposit = function (value) {
  this.balance += value;
};
BankAccount.prototype.withdraw = function (value) {
  if (this.balance < value) console.log("Insufficient funds");
  else this.balance -= value;
};

BankAccount.prototype.getInfo = function () {
  console.log(`
    Account: ${this.accountNumber}
    Owner: ${this.owner}
    Balance: ${this.balance}
    `);
};

const account1 = new BankAccount("Rene", 1500, "ACC001");
const account2 = new BankAccount("Maria", 3000, "ACC002");
account1.deposit(500);
account1.withdraw(700);
account1.withdraw(5000);
account1.getInfo();
console.log(account1);
console.log(account2);
