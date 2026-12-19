function serialize(target) {
  return Array.from(target.elements).reduce((acc, el) => {
    if (!el.name) return acc;

    acc[el.name] = el.value;

    return acc;
  }, {});
}

class User {
  static #url = "https://jsonplaceholder.typicode.com/users"; //https://jsonplaceholder.typicode.com/users
  static #users = [];
  static #ul = document.createElement("ul");
  static #form = document.createElement("form");
  static #nitialValues = {
    name: "",
    email: "",
  };

  constructor(data) {
    this.name = data.name;
    this.email = data.email;
  }

  static async getAll() {
    try {
      const response = await fetch(this.#url);

      if (!response.ok) throw response;

      this.#users = await response.json();

      return this.#users;
    } catch (error) {
      console.log("Error: ", error);
    }
  }

  static renderUser(user) {
    let li = document.createElement("li");
    li.innerText = user.name;
    // return `<li>${user.name}</li>`;
    return li;
  }
  static render() {
    // this.#ul = document.createElement("ul");

    let users = this.#users;

    users.forEach((user) => this.#ul.appendChild(this.renderUser(user)));

    return this.#ul;
  }

  static onSubmit(e) {
    e.preventDefault();

    let data = serialize(e.target);
    let user = new User(data);
    const errors = user.validate();

    console.log(data);

    if (Object.keys(errors).length > 0) {
      this.#form.innerHTML = this.formHTML({ data, errors });
      return;
    }

    user.save();
  }

  save() {
    return User.save(this);
  }

  static async save(user) {
    console.log(JSON.stringify(user));
    try {
      const response = await fetch(this.#url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
      });
      console.log(response);
      const data = await response.json();

      this.#users.unshift(data);
      this.#ul.prepend(this.renderUser(data));
    } catch (error) {
      console.log("Error: ", error);
    }
  }

  validate() {
    let errors = {};

    if (!this.name) {
      errors.name = "Name is required!";
    }
    if (!this.email) {
      errors.email = "Email is required!";
    }

    return errors;
  }

  static formHTML({ data, errors }) {
    return `
      <form>
        <div>
          <label>Name:</label>
          <input name="name" value="${data.name}" />
          ${errors.name || ""}
        </div>

        <div>
          <label>Email:</label>
          <input name="email" value="${data.email}" />
          ${errors.email || ""}
        </div>
        <input type="submit" value="Submit" />
      </form>
    `;
  }

  static renderForm() {
    this.#form.onsubmit = this.onSubmit.bind(this);
    this.#form.innerHTML = this.formHTML({
      data: this.#nitialValues,
      errors: {},
    });

    return this.#form;
  }
}

async function main() {
  const users = await User.getAll();

  const template = User.render();
  const form = User.renderForm();

  document.body.insertAdjacentElement("afterbegin", form);
  document.body.insertAdjacentElement("afterbegin", template);

  // console.log(users);
  // console.log(template);
}

main();
