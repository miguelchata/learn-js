const permissions = {
  admin: ["read", "write", "delete"],
  developer: ["read", "write"],
  user: ["read"],
};

function User(name, email, role) {
  this.name = name;
  this.email = email;
  this.role = role;
  this.active = false;
}

User.prototype.login = function () {
  this.active = true;
  console.log(`${this.name} logged in`);
};
User.prototype.getProfile = function () {
  return {
    name: this.name,
    email: this.email,
    role: this.role,
    active: this.active,
  };
};
User.prototype.hasPermission = function (action) {
  if (permissions[this.role].includes(action)) return true;

  return false;
};

const user1 = new User("Rene", "rene@example.com", "developer");
const user2 = new User("Maria", "maria@example.com", "admin");

user1.login();
console.log(user1.hasPermission("delete"));
console.log(user1.prototype === user2.prototype);
console.log(Object.getPrototypeOf(user1) === user2.prototype);

console.log(user1);
console.log(user2);

function Developer(name, email, language) {
  // this.name = name;
  // this.email = email;
  User.apply(this, [name, email, "developer"]);
  this.language = language;
  // this.active = false;
}
Developer.prototype = Object.create(User.prototype);
Developer.prototype.constructor = Developer;

Developer.prototype.code = function () {
  console.log(`${this.name} is coding in ${this.language}`);
};
Developer.prototype.getSkill = function () {
  return { language: this.language };
};
Developer.prototype.getProfile = function () {
  // const parent = Object.getPrototypeOf(Object.getPrototypeOf(this));

  return { ...User.prototype.getProfile.call(this), language: this.language };
};

const dev1 = new Developer("Jose", "rene@example.com", "JavaScript");
console.log(dev1);
dev1.login();
dev1.code();
console.log(dev1.getSkill());
console.log(Object.getPrototypeOf(dev1) === Developer.prototype);
console.log(dev1 instanceof User);

function SeniorDeveloper(name, email, language, yearsExperience) {
  Developer.apply(this, [name, email, language]);
  this.yearsExperience = yearsExperience;
}

SeniorDeveloper.prototype = Object.create(Developer.prototype);
SeniorDeveloper.prototype.constructor = SeniorDeveloper;
SeniorDeveloper.prototype.reviewCode = function () {
  console.log(`${this.name} reviewed the code`);
};
SeniorDeveloper.prototype.mentor = function (person) {
  console.log(`${this.name} is mentoring ${person}`);
};
SeniorDeveloper.prototype.getProfile = function () {
  return {
    ...Developer.prototype.getProfile.call(this),
    yearsExperience: this.yearsExperience,
  };
};

const senior = new SeniorDeveloper(
  "George",
  "george@example.com",
  "javascript",
  7,
);

senior.login();
senior.reviewCode();
senior.mentor("Monica");
console.log(senior.getProfile());

console.log(senior);
