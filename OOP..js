class Book {
  #price;

  constructor(title, author, price, stock = 0) {
    this.title = title;
    this.author = author;
    this.#price = price;
    this.stock = stock;
  }

  get price() {
    return this.#price;
  }

  set price(value) {
    if (value <= 0) throw new Error("ფასი უნდა იყოს 0-ზე მეტი");
    this.#price = value;
  }

  isAvailable() {
    return this.stock > 0;
  }

  getInfo() {
    return `"${this.title}" — ${this.author}, ${this.price}₾ (მარაგში: ${this.stock})`;
  }
}

class EBook extends Book {
  constructor(title, author, price, fileSizeMB) {
    super(title, author, price, Infinity);
    this.fileSizeMB = fileSizeMB;
  }

  getInfo() {
    return `"${this.title}" — ${this.author}, ${this.price}₾ (${this.fileSizeMB}MB, ელ. ვერსია)`;
  }
}

class Customer {
  constructor(name, balance) {
    this.name = name;
    this.balance = balance;
    this.purchased = [];
  }
}

class Bookstore {
  #books = [];

  constructor(name) {
    this.name = name;
  }

  addBook(book) {
    this.#books.push(book);
    console.log(`დაემატა: ${book.title}`);
  }

  findByAuthor(author) {
    return this.#books.filter((b) =>
      b.author.toLowerCase().includes(author.toLowerCase()),
    );
  }

  showAll() {
    console.log(`\n=== ${this.name} ===`);
    this.#books.forEach((b) => console.log(b.getInfo()));
  }

  sell(title, customer) {
    const book = this.#books.find((b) => b.title === title);

    if (!book) return console.log(`"${title}" ვერ მოიძებნა`);
    if (!book.isAvailable()) return console.log(`"${title}" მარაგში აღარ არის`);
    if (customer.balance < book.price)
      return console.log(`${customer.name}-ს არ ჰყოფნის თანხა`);

    book.stock--;
    customer.balance -= book.price;
    customer.purchased.push(book.title);
    console.log(
      `${customer.name}-მ იყიდა "${book.title}". დარჩა: ${customer.balance}₾`,
    );
  }
}

const store = new Bookstore("ბიბლუსი");

store.addBook(new Book("ვეფხისტყაოსანი", "შოთა რუსთაველი", 25, 3));
store.addBook(new Book("დათა თუთაშხია", "ჭაბუა ამირეჯიბი", 30, 1));
store.addBook(
  new EBook("JavaScript: The Good Parts", "Douglas Crockford", 15, 4),
);

store.showAll();

const ilia = new Customer("ილია", 50);

console.log("");
store.sell("დათა თუთაშხია", ilia);
store.sell("დათა თუთაშხია", ilia);
store.sell("ვეფხისტყაოსანი", ilia);
store.sell("JavaScript: The Good Parts", ilia);

console.log("\nნაყიდი წიგნები:", ilia.purchased);
console.log(
  "ძიება 'ამირეჯიბი':",
  store.findByAuthor("ამირეჯიბი").map((b) => b.title),
);
