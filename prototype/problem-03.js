// mixins
const NotificationMixin = {
  sendNotification(message) {
    console.log(`Notification sent to ${this.name}:`, message);
  },
};

const ActivityMixin = {
  logActivity(activity) {
    console.log(`Activity: ${this.name} -`, activity);
    this.activities.push(activity);
  },
};

const ExportMixin = {
  exportData() {
    return { name: this.name, email: this.email };
  },
};

function Customer(name, email) {
  this.name = name;
  this.email = email;
  this.activities = [];
}

Object.assign(
  Customer.prototype,
  NotificationMixin,
  ActivityMixin,
  ExportMixin,
);

const customer = new Customer("Juano", "juano@example.com");

customer.sendNotification("Your order was shipped");
customer.logActivity("Updated profile");
console.log(customer.exportData());

console.log(customer);

function Admin(name, email) {
  this.name = name;
  this.email = email;
  this.activities = [];
}

Object.assign(Admin.prototype, NotificationMixin, ActivityMixin, ExportMixin);

const admin = new Admin();

console.log(admin);
