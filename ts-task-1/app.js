// 1. Cover the following code with types
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
function addNumbers(a, b) {
    return a + b;
}
function multiplyNumbers(a, b) {
    return a * b;
}
function findLargest(numbers) {
    var largest = -Infinity;
    for (var i = 0; i < numbers.length; i++) {
        if (numbers[i] > largest) {
            largest = numbers[i];
        }
    }
    return largest;
}
function getLetterCount(str) {
    var letterCount = {};
    for (var i = 0; i < str.length; i++) {
        var letter = str[i].toLowerCase();
        if (letterCount[letter]) {
            letterCount[letter]++;
        }
        else {
            letterCount[letter] = 1;
        }
    }
    return letterCount;
}
var myNumber = 42;
var myString = "Hello, TypeScript!";
var myBoolean = true;
var myArray = [1, 2, 3, 4, 5];
var myObject = { name: "John Doe", age: 30 };
var myAny = 42;
myAny = "Hello, TypeScript!";
myAny = { name: "Jane Doe", age: 25 };
/* ******************************************************************************************************************************** */
function linearSearch(array, target) {
    for (var i = 0; i < array.length; i++) {
        if (array[i] === target) {
            return i;
        }
    }
    return -1;
}
function binarySearch(array, target) {
    var left = 0;
    var right = array.length - 1;
    while (left <= right) {
        var mid = Math.floor((left + right) / 2);
        if (array[mid] === target) {
            return mid;
        }
        else if (array[mid] < target) {
            left = mid + 1;
        }
        else {
            right = mid - 1;
        }
    }
    return -1;
}
var TreeNode = /** @class */ (function () {
    function TreeNode(value) {
        this.value = value;
        this.children = [];
    }
    TreeNode.prototype.addChild = function (node) {
        this.children.push(node);
    };
    return TreeNode;
}());
function depthFirstSearch(root, target) {
    var stack = [root];
    while (stack.length > 0) {
        var node = stack.pop();
        if (node === undefined) {
            continue;
        }
        if (node.value === target) {
            return node;
        }
        for (var i = node.children.length - 1; i >= 0; i--) {
            stack.push(node.children[i]);
        }
    }
    return null;
}
var root = new TreeNode(1);
var child1 = new TreeNode(2);
var child2 = new TreeNode(3);
var grandchild1 = new TreeNode(4);
var grandchild2 = new TreeNode(5);
var BurgerBuilder = /** @class */ (function () {
    function BurgerBuilder() {
        this.burger = {};
    }
    BurgerBuilder.prototype.addPatty = function (type) {
        this.burger.patty = type;
        return this;
    };
    BurgerBuilder.prototype.addCheese = function (type) {
        this.burger.cheese = type;
        return this;
    };
    BurgerBuilder.prototype.addSauce = function (type) {
        this.burger.sauce = type;
        return this;
    };
    BurgerBuilder.prototype.addToppings = function (toppings) {
        this.burger.toppings = toppings;
        return this;
    };
    BurgerBuilder.prototype.build = function () {
        return new Burger(this.burger);
    };
    return BurgerBuilder;
}());
var Burger = /** @class */ (function () {
    function Burger(burger) {
        this.patty = burger.patty;
        this.cheese = burger.cheese;
        this.sauce = burger.sauce;
        this.toppings = burger.toppings;
    }
    Burger.prototype.describe = function () {
        var description = "Burger with ".concat(this.patty, " patty, ");
        if (this.cheese) {
            description += "".concat(this.cheese, " cheese, ");
        }
        if (this.sauce) {
            description += "".concat(this.sauce, " sauce, ");
        }
        if (this.toppings) {
            description += "".concat(this.toppings.join(", "), " toppings");
        }
        return description;
    };
    return Burger;
}());
var burger = new BurgerBuilder()
    .addPatty("beef")
    .addCheese("cheddar")
    .addSauce("ketchup")
    .addToppings(["lettuce", "tomato"])
    .build();
console.log(burger.describe());
var Person = /** @class */ (function () {
    function Person(name, age) {
        this.name = name;
        this.age = age;
    }
    Person.prototype.introduce = function () {
        console.log("Hi, my name is ".concat(this.name, " and I'm ").concat(this.age, " years old."));
    };
    Person.prototype.celebrateBirthday = function () {
        this.age++;
        console.log("Happy birthday, ".concat(this.name, "! You are now ").concat(this.age, " years old."));
    };
    return Person;
}());
var BankAccount = /** @class */ (function () {
    function BankAccount(owner, balance) {
        this.owner = owner;
        this.balance = balance;
    }
    BankAccount.prototype.deposit = function (amount) {
        this.balance += amount;
        console.log("".concat(amount, " deposited. Current balance is ").concat(this.balance, "."));
    };
    BankAccount.prototype.withdraw = function (amount) {
        if (amount > this.balance) {
            console.log("Insufficient funds. Current balance is ".concat(this.balance, "."));
        }
        else {
            this.balance -= amount;
            console.log("".concat(amount, " withdrawn. Current balance is ").concat(this.balance, "."));
        }
    };
    return BankAccount;
}());
var Rectangle = /** @class */ (function () {
    function Rectangle(width, height) {
        this.width = width;
        this.height = height;
    }
    Object.defineProperty(Rectangle.prototype, "area", {
        get: function () {
            return this.width * this.height;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rectangle.prototype, "perimeter", {
        get: function () {
            return 2 * (this.width + this.height);
        },
        enumerable: false,
        configurable: true
    });
    return Rectangle;
}());
var TodoList = /** @class */ (function () {
    function TodoList() {
        this.tasks = [];
    }
    TodoList.prototype.addTask = function (task) {
        this.tasks.push(task);
        console.log("Task \"".concat(task, "\" added. Total tasks: ").concat(this.tasks.length, "."));
    };
    TodoList.prototype.removeTask = function (task) {
        var index = this.tasks.indexOf(task);
        if (index === -1) {
            console.log("Task \"".concat(task, "\" not found."));
        }
        else {
            this.tasks.splice(index, 1);
            console.log("Task \"".concat(task, "\" removed. Total tasks: ").concat(this.tasks.length, "."));
        }
    };
    return TodoList;
}());
var Book = /** @class */ (function () {
    function Book(id, title, author, publishedYear) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.publishedYear = publishedYear;
    }
    return Book;
}());
var BookCollection = /** @class */ (function () {
    function BookCollection() {
        this.books = [];
    }
    BookCollection.prototype.fetchData = function () {
        return __awaiter(this, void 0, void 0, function () {
            var response, data;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, fetch("https://my-book-api.com/books")];
                    case 1:
                        response = _a.sent();
                        return [4 /*yield*/, response.json()];
                    case 2:
                        data = _a.sent();
                        this.books = data.map(function (book) {
                            return new Book(book.id, book.title, book.author, book.publishedYear);
                        });
                        return [2 /*return*/];
                }
            });
        });
    };
    BookCollection.prototype.logBooks = function () {
        console.log(this.books);
    };
    BookCollection.prototype.findBookById = function (id) {
        for (var i = 0; i < this.books.length; i++) {
            if (this.books[i].id === id) {
                return this.books[i];
            }
        }
        return undefined;
    };
    BookCollection.prototype.addBook = function (book) {
        this.books.push(book);
    };
    BookCollection.prototype.removeBookById = function (id) {
        this.books = this.books.filter(function (book) { return book.id !== id; });
    };
    return BookCollection;
}());
