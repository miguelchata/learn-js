const emailNotification = {
  send(message) {
    console.log("Email message: ", message);
  },
};
const smsNotification = {
  send(message) {
    console.log("SMS message: ", message);
  },
};

const noNotification = {
  send(message) {},
};

const noWithdrawalFee = {
  apply() {},
};
const fixedWithdrawalFee = {
  apply() {},
};
const percentajeWithdrawalFee = {
  apply() {},
};

const normalInterest = {
  calculate() {},
};
const bonusInterest = {
  calculate() {},
};

class BankAccount {
  #balance;
  #withdrawalLimit;
  #transactions;
  #owner;
  #accountNumber;
  #notification;

  static bankName = "Global Bank";
  static totalAccounts = 0;
  static counter = 0;

  constructor(owner, balance, withdrawalLimit, notification = noNotification) {
    this.#owner = owner;
    this.#balance = balance;
    this.#accountNumber = BankAccount.generateAccountNumber();
    this.#withdrawalLimit = withdrawalLimit;
    this.#transactions = [];
    this.#notification = notification;

    BankAccount.totalAccounts++;
  }

  get owner() {
    return this.#owner;
  }

  get accountNumber() {
    return this.#accountNumber;
  }

  get balance() {
    return this.#balance;
  }

  get withdrawalLimit() {
    return this.#withdrawalLimit;
  }

  set withdrawalLimit(value) {
    if (value > 0) {
      this.#withdrawalLimit = value;
    }
  }
  get transactions() {
    return [...this.#transactions];
  }

  static generateAccountNumber() {
    BankAccount.counter++;
    const pad = String(BankAccount.counter).padStart(3, "0");
    return `ACC-${pad}`;
  }

  static getBankInfo() {
    return {
      bankName: BankAccount.bankName,
      totalAccounts: BankAccount.totalAccounts,
    };
  }

  isValidType(type) {
    return type === "deposit";
  }

  processDeposit(amount, type = "deposit") {
    if (this.isValidType(type) && this.#isValidDeposit(amount)) {
      this.#addBalance(amount);
      this.#recordTransaction({
        type,
        amount,
        balanceAfter: this.#balance,
      });
      return ["success", type];
    } else {
      return ["rejected", type];
    }
  }

  deposit(amount, type) {
    const [result, theType] = this.processDeposit(amount, type);

    if (result === "success")
      this.#notification.send(
        `${theType.toUpperCase()} of ${amount} completed`,
      );
    else this.#notification.send(`${theType.toUpperCase()} was rejected`);
  }

  #isValidWithdraw(amount) {
    return (
      amount > 0 && amount <= this.#withdrawalLimit && amount <= this.#balance
    );
  }
  #isValidDeposit(amount) {
    return amount > 0;
  }
  #addBalance(amount) {
    this.#balance += amount;
  }

  #removeBalance(amount) {
    this.#balance -= amount;
  }

  #recordTransaction(data) {
    this.#transactions.push(data);
  }

  processWithdraw(amount) {
    if (this.#isValidWithdraw(amount)) {
      this.#removeBalance(amount);
      this.#recordTransaction({
        type: "withdraw",
        amount,
        balanceAfter: this.#balance,
      });

      return "success";
    } else {
      // console.log("Rejected");
      return "rejected";
    }
  }

  withdraw(amount) {
    const makeWithdraw = this.processWithdraw(amount);

    if (makeWithdraw === "success")
      this.#notification.send(`WITHDRAW of ${amount} completed`);
    else this.#notification.send(`WITHDRAW of ${amount} rejected`);
  }

  getTotalDeposits() {
    return this.#transactions
      .filter((trans) => trans.type === "deposit")
      .reduce((acc, trans) => acc + trans.amount, 0);
  }

  getTotalWithdrawals() {
    return this.#transactions
      .filter((trans) => trans.type === "withdraw")
      .reduce((acc, trans) => acc + trans.amount, 0);
  }

  getAccountSummary() {
    return {
      owner: this.#owner,
      accountNumber: this.accountNumber,
      balance: this.#balance,
      totalDeposits: this.getTotalDeposits(),
      totalWithdrawals: this.getTotalWithdrawals(),
      transactionCount: this.#transactions.length,
    };
  }
}

const bankAccount = new BankAccount("Anna", 2000, 500, smsNotification);
bankAccount.deposit(100);
bankAccount.deposit(400);
bankAccount.withdraw(1000);
bankAccount.withdraw(500);
bankAccount.withdraw(500);
bankAccount.withdraw(500);
bankAccount.withdraw(500);
bankAccount.withdraw(500);

console.log("Transactions:", bankAccount.transactions);
console.log("Balance:", bankAccount.balance);
console.log("Total deposits:", bankAccount.getTotalDeposits());
console.log("Total withdrawals:", bankAccount.getTotalWithdrawals());
console.log("Summary:", bankAccount.getAccountSummary());

console.log("Bank name:", BankAccount.bankName);
console.log("Total Accounts:", BankAccount.totalAccounts);
console.log("Bank Info", BankAccount.getBankInfo());

console.log(bankAccount);

class SavingsAccount extends BankAccount {
  #withdrawalsRemaining = 3;
  #interestRate;
  constructor(owner, balance, withdrawalLimit, interestRate, notification) {
    super(owner, balance, withdrawalLimit, notification);
    this.#interestRate = interestRate;
  }

  get interestRate() {
    return this.#interestRate;
  }

  isWithdrawalRemaining() {
    return this.#withdrawalsRemaining > 0;
  }

  processWithdraw(amount) {
    if (this.isWithdrawalRemaining()) {
      const result = super.processWithdraw(amount);

      if (result === "success") this.#withdrawalsRemaining--;
      return result;
    } else {
      return "rejected";
    }
  }

  getAccountSummary() {
    return {
      ...super.getAccountSummary(),
      withdrawalsRemaining: this.#withdrawalsRemaining,
      interestRate: this.#interestRate,
    };
  }

  calculateInterest() {
    return this.balance * this.#interestRate;
  }

  isValidType(type) {
    return super.isValidType(type) || type === this.interestType();
  }

  interestType() {
    return "interest";
  }
  applyInterest() {
    super.deposit(this.calculateInterest(), this.interestType());
  }
}

const sAccount = new SavingsAccount(
  "Laura",
  5000,
  500,
  0.05,
  emailNotification,
);

sAccount.withdraw(300);
sAccount.withdraw(200);
sAccount.withdraw(200);
sAccount.withdraw(100);

sAccount.applyInterest();

console.log(sAccount.transactions);

console.log(sAccount);

class PremiumSavingAccount extends SavingsAccount {
  static bonusInterestRate = 0.02;

  isWithdrawalRemaining() {
    return true;
  }

  calculateInterest() {
    return (
      this.balance *
      (this.interestRate + PremiumSavingAccount.bonusInterestRate)
    );
  }

  // withdraw(amount) {
  //   // return super.withdraw(amount);
  //   return BankAccount.prototype.withdraw.call(this, amount);
  // }

  interestType() {
    return "premium-interest";
  }

  // applyInterest() {
  //   const interest =
  //     this.balance *
  //     (this.interestRate + PremiumSavingAccount.bonusInterestRate);
  //   // console.log(interest, this);

  //   BankAccount.prototype.deposit.call(this, interest, "premium-interest");
  // }

  getAccountSummary() {
    return {
      ...super.getAccountSummary(),
      accountType: "premium",
      bonusInterestRate: PremiumSavingAccount.bonusInterestRate,
    };
  }
}

const psAccount = new PremiumSavingAccount(
  "Mary",
  3000,
  400,
  0.05,
  smsNotification,
);

psAccount.withdraw(300);
psAccount.withdraw(200);
psAccount.withdraw(200);
psAccount.withdraw(100);

psAccount.applyInterest();
console.log(psAccount.getAccountSummary());

console.log(psAccount);

//  polymorphism
const accounts = [
  new BankAccount("George", 1000, 200),
  new SavingsAccount("Karen", 2000, 300, 0.1),
  new PremiumSavingAccount("Flower", 3000, 400, 0.2),
];

accounts.forEach((account, idx) => {
  account.withdraw(100);

  console.log(account.getAccountSummary());

  console.log("withdraw #", idx + 1, ":", account.balance);
});

// mixinss

const pa0Account = new PremiumSavingAccount("Julia", 500, 50, 0.01);

// pa0Account.notification.send("Message you");

// Object.assign(PremiumSavingAccount.prototype, emailNotification);

const pa1Account = new PremiumSavingAccount(
  "Marc",
  1000,
  100,
  0.04,
  emailNotification,
);

// pa1Account.notification.send("I send a msg");

// Object.assign(PremiumSavingAccount.prototype, smsNotification);

const pa2Account = new PremiumSavingAccount(
  "Laura",
  2000,
  200,
  0.05,
  smsNotification,
);

// pa2Account.notification.send("I send a msg 1");
