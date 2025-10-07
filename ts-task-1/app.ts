// 1. Cover the following code with types

function addNumbers(a: number, b: number): number {
  return a + b;
}

function multiplyNumbers(a: number, b: number): number {
  return a * b;
}

function findLargest(numbers: number[]): number {
  let largest: number = -Infinity;

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > largest) {
      largest = numbers[i];
    }
  }

  return largest;
}

function getLetterCount(str: string) {
  let letterCount: {
    [key: string]: number;
  } = {};

  for (let i = 0; i < str.length; i++) {
    let letter = str[i].toLowerCase();
    if (letterCount[letter]) {
      letterCount[letter]++;
    } else {
      letterCount[letter] = 1;
    }
  }

  return letterCount;
}

const myNumber = 42;
const myString = "Hello, TypeScript!";
const myBoolean = true;
const myArray = [1, 2, 3, 4, 5];
const myObject = { name: "John Doe", age: 30 };

let myAny: number | string | { name: string; age: number } = 42;
myAny = "Hello, TypeScript!";
myAny = { name: "Jane Doe", age: 25 };

/* ******************************************************************************************************************************** */

function linearSearch(array: unknown[], target: unknown) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === target) {
      return i;
    }
  }
  return -1;
}

function binarySearch(array: number[], target: number) {
  let left = 0;
  let right = array.length - 1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (array[mid] === target) {
      return mid;
    } else if (array[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
}

class TreeNode {
  value: number;
  children: TreeNode[];

  constructor(value: number) {
    this.value = value;
    this.children = [];
  }

  addChild(node: TreeNode) {
    this.children.push(node);
  }
}

function depthFirstSearch(root: TreeNode, target: number) {
  let stack = [root];

  while (stack.length > 0) {
    let node = stack.pop();
    if (node === undefined) {
      continue;
    }
    if (node.value === target) {
      return node;
    }
    for (let i = node.children.length - 1; i >= 0; i--) {
      stack.push(node.children[i]);
    }
  }

  return null;
}

let root = new TreeNode(1);
let child1 = new TreeNode(2);
let child2 = new TreeNode(3);
let grandchild1 = new TreeNode(4);
let grandchild2 = new TreeNode(5);

// 2. Cover the following code with types. Each class should implement an interface

type BurgetType = {
  patty?: string;
  cheese?: string;
  sauce?: string;
  toppings?: string[];
};

interface IBurgerBuilder {
  addPatty(type: string): IBurgerBuilder;
  addCheese(type: string): IBurgerBuilder;
  addSauce(type: string): IBurgerBuilder;
  addToppings(toppings: string[]): IBurgerBuilder;
  build(): Burger;
}

class BurgerBuilder implements IBurgerBuilder {
  burger: BurgetType;
  constructor() {
    this.burger = {};
  }

  addPatty(type: string) {
    this.burger.patty = type;
    return this;
  }

  addCheese(type: string) {
    this.burger.cheese = type;
    return this;
  }

  addSauce(type: string) {
    this.burger.sauce = type;
    return this;
  }

  addToppings(toppings: string[]) {
    this.burger.toppings = toppings;
    return this;
  }

  build() {
    return new Burger(this.burger);
  }
}

interface IBurger {
  describe(): string;
}

class Burger implements IBurger {
  patty?: string;
  cheese?: string;
  sauce?: string;
  toppings?: string[];

  constructor(burger: BurgetType) {
    this.patty = burger.patty;
    this.cheese = burger.cheese;
    this.sauce = burger.sauce;
    this.toppings = burger.toppings;
  }

  describe() {
    let description = `Burger with ${this.patty} patty, `;
    if (this.cheese) {
      description += `${this.cheese} cheese, `;
    }
    if (this.sauce) {
      description += `${this.sauce} sauce, `;
    }
    if (this.toppings) {
      description += `${this.toppings.join(", ")} toppings`;
    }
    return description;
  }
}

let burger = new BurgerBuilder()
  .addPatty("beef")
  .addCheese("cheddar")
  .addSauce("ketchup")
  .addToppings(["lettuce", "tomato"])
  .build();
console.log(burger.describe());

/* ******************************************************************************************************************************** */

interface IPerson {
  name: string;
  age: number;
  introduce(): void;
  celebrateBirthday(): void;
}

class Person implements IPerson {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  introduce() {
    console.log(`Hi, my name is ${this.name} and I'm ${this.age} years old.`);
  }

  celebrateBirthday() {
    this.age++;
    console.log(
      `Happy birthday, ${this.name}! You are now ${this.age} years old.`
    );
  }
}
/* ******************************************************************************************************************************** */

interface IBankAccount {
  owner: string;
  balance: number;
  deposit(amount: number): void;
  withdraw(amount: number): void;
}

class BankAccount implements IBankAccount {
  owner: string;
  balance: number;

  constructor(owner: string, balance: number) {
    this.owner = owner;
    this.balance = balance;
  }

  deposit(amount: number) {
    this.balance += amount;
    console.log(`${amount} deposited. Current balance is ${this.balance}.`);
  }

  withdraw(amount: number) {
    if (amount > this.balance) {
      console.log(`Insufficient funds. Current balance is ${this.balance}.`);
    } else {
      this.balance -= amount;
      console.log(`${amount} withdrawn. Current balance is ${this.balance}.`);
    }
  }
}
/* ******************************************************************************************************************************** */

interface IRectangle {
  width: number;
  height: number;
  area: number;
  perimeter: number;
}

class Rectangle implements IRectangle {
  width: number;
  height: number;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
  }

  get area() {
    return this.width * this.height;
  }

  get perimeter() {
    return 2 * (this.width + this.height);
  }
}
/* ******************************************************************************************************************************** */

interface ITodoList {
  tasks: string[];
}

class TodoList {
  tasks: string[];
  constructor() {
    this.tasks = [];
  }

  addTask(task: string) {
    this.tasks.push(task);
    console.log(`Task "${task}" added. Total tasks: ${this.tasks.length}.`);
  }

  removeTask(task: string) {
    let index = this.tasks.indexOf(task);
    if (index === -1) {
      console.log(`Task "${task}" not found.`);
    } else {
      this.tasks.splice(index, 1);
      console.log(`Task "${task}" removed. Total tasks: ${this.tasks.length}.`);
    }
  }
}
/* ******************************************************************************************************************************** */

interface IBook {
  id: number;
  title: string;
  author: string;
  publishedYear: number;
}

class Book {
  id: number;
  title: string;
  author: string;
  publishedYear: number;

  constructor(
    id: number,
    title: string,
    author: string,
    publishedYear: number
  ) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.publishedYear = publishedYear;
  }
}

interface IBookCollection {
  books: Book[];
  fetchData(): Promise<void>;
  logBooks(): void;
  findBookById(id: number): Book | undefined;
  addBook(book: Book): void;
  removeBookById(id: number): void;
}

class BookCollection {
  books: Book[];

  constructor() {
    this.books = [];
  }

  async fetchData() {
    const response = await fetch("https://my-book-api.com/books");
    const data = await response.json();
    this.books = data.map(
      (book: Book) =>
        new Book(book.id, book.title, book.author, book.publishedYear)
    );
  }

  logBooks() {
    console.log(this.books);
  }

  findBookById(id: number) {
    for (let i = 0; i < this.books.length; i++) {
      if (this.books[i].id === id) {
        return this.books[i];
      }
    }
    return undefined;
  }

  addBook(book: Book) {
    this.books.push(book);
  }

  removeBookById(id: number) {
    this.books = this.books.filter((book) => book.id !== id);
  }
}
