const numbers = [1, 2, 2, 3, 4, 4, 5, 6, 6];

const singles = numbers.reduce((acc, value) => {
  if (acc.includes(value)) {
    return acc;
  }
  acc.push(value);
  return acc;
}, []);

console.log(singles);

const mixed = [0, 1, 0, 3, 12, 0, 5];

const lastZeros = mixed.sort((a, b) => {
  if (a === 0) return 1;
  if (b === 0) return -1;

  // if (a < b) return 1;
  // if (a > b) return -1;

  return 0;
});

console.log(lastZeros);

const concert = {
  name: "Paul McCartney concert",
  duration: 3,
  tickets: [1, 2, 3, 4, 5],
  sold: [],
  register(ticket) {
    if (!this.tickets.includes(ticket)) console.log("Invalid ticket!");
    else if (this.sold.includes(ticket))
      console.log("This ticket already registed!");
    else {
      this.sold.push(ticket);
      // const index = this.tickets.indexOf(ticket);
      // this.tickets.splice(index, 1);
      this.tickets = this.tickets.filter((value) => value !== ticket);
      console.log(`Registered ticket: ${ticket}`);
    }
  },
  show() {
    console.log(
      `Tickets sold: ${this.sold.length}, Tickets availible: ${this.tickets.length}`,
    );
  },
  return(ticket) {
    if (!this.sold.includes(ticket))
      console.log("This ticket is not registered!");

    this.tickets.push(ticket);
    // const index = this.sold.indexOf(ticket);
    // this.sold.splice(index, 1);
    this.sold = this.sold.filter((value) => value !== ticket);
  },
};
concert.register(2);
concert.register(3);
concert.register(2);
concert.register(6);
concert.show();
concert.return(2);
concert.show();
concert.return(6);
