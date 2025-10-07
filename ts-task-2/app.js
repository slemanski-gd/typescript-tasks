"use strict";
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
// 1. Create an enum that would fit as argument for the given function:
var Animal;
(function (Animal) {
    Animal[Animal["Dog"] = 0] = "Dog";
    Animal[Animal["Cat"] = 1] = "Cat";
    Animal[Animal["Bird"] = 2] = "Bird";
    Animal[Animal["Fish"] = 3] = "Fish";
    Animal[Animal["Other"] = 4] = "Other";
})(Animal || (Animal = {}));
function makeAnimalSound(type) {
    switch (type) {
        case Animal.Dog:
            console.log("Woof!");
            break;
        case Animal.Cat:
            console.log("Meow!");
            break;
        case Animal.Bird:
            console.log("Chirp!");
            break;
        case Animal.Fish:
            console.log("Blub!");
            break;
        default:
            console.log("Unknown animal type");
            break;
    }
}
// 2. Add a type that would cover the structure of the given object:
const AnimalType = {
    Cat: "Cat",
    Dog: "Dog",
    Bird: "Bird",
};
function getPetDescription(pet) {
    const animal = AnimalType[pet.type];
    return `${pet.name} is a ${animal.toLowerCase()} that is ${pet.age} years old.`;
}
const myPet = {
    name: "Fluffy",
    age: 5,
    type: AnimalType.Cat,
};
console.log(getPetDescription(myPet));
function getPetOwnerDescription(owner) {
    const pets = owner.pets.map((pet) => {
        const animal = AnimalType[pet.type];
        return `${pet.name} the ${animal.toLowerCase()}`;
    });
    return `${owner.name} is ${owner.age} years old and has ${pets.length} pets: ${pets.join(", ")}.`;
}
const myPetOwner = {
    name: "John Doe",
    age: 30,
    pets: [
        {
            name: "Fluffy",
            age: 5,
            type: AnimalType.Cat,
        },
        {
            name: "Spot",
            age: 3,
            type: AnimalType.Dog,
        },
    ],
};
console.log(getPetOwnerDescription(myPetOwner));
// 4. Create a generic function that would make the following code compile:
const myPets = [
    { name: "Max", age: 3, type: AnimalType.Dog },
    { name: "Fluffy", age: 1, type: AnimalType.Cat },
    { name: "Tweety", age: 2, type: AnimalType.Bird },
];
const mapPetNames = (pets) => pets.map((pet) => pet.name);
const petNames = mapPetNames(myPets);
console.log(petNames); // ['Max', 'Fluffy', 'Tweety']
/* ******************************************************************************************************************************** */
function myPrint(arg) {
    console.log(arg);
}
myPrint("hello");
myPrint(42);
myPrint(true);
/* ******************************************************************************************************************************** */
function firstElement(arr) {
    return arr[0];
}
const numbers = [1, 2, 3, 4, 5];
const firstNumber = firstElement(numbers); // firstNumber is of type number
const strings = ["apple", "banana", "orange"];
const firstString = firstElement(strings); // firstString is of type string
let pair1 = { first: "one", second: 1 };
let pair2 = { first: () => { }, second: [] };
let pair3 = { first: true, second: { x: 1 } };
// 5. Create a decorator '@log' that would print given message:
function log(value, context) {
    const originalMethod = value;
    return function (...args) {
        console.log(`Calling ${String(context.name)} with arguments: ${JSON.stringify(args)}`);
        const result = originalMethod.apply(this, args);
        console.log(`Result:`, result);
        return result;
    };
}
let MyClass = (() => {
    let _instanceExtraInitializers = [];
    let _myMethod_decorators;
    return class MyClass {
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _myMethod_decorators = [log];
            __esDecorate(this, null, _myMethod_decorators, { kind: "method", name: "myMethod", static: false, private: false, access: { has: obj => "myMethod" in obj, get: obj => obj.myMethod }, metadata: _metadata }, null, _instanceExtraInitializers);
            if (_metadata) Object.defineProperty(this, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        }
        myMethod(arg1, arg2) {
            return arg1 + arg2;
        }
        constructor() {
            __runInitializers(this, _instanceExtraInitializers);
        }
    };
})();
const myObj = new MyClass();
myObj.myMethod(2, 3);
function Playable(Base) {
    return class extends Base {
        duration = 0;
        currentTime = 0;
        play() {
            console.log("start playing...");
        }
        pause() {
            console.log("paused playing...");
        }
        stop() {
            console.log("stopped playing...");
        }
        getDuration() {
            return this.duration;
        }
        getCurrentTime() {
            return this.currentTime;
        }
    };
}
class RegularVideo {
    title;
    url;
    constructor(title, url) {
        this.title = title;
        this.url = url;
    }
}
class PremiumVideo {
    title;
    url;
    constructor(title, url) {
        this.title = title;
        this.url = url;
    }
}
class LiveVideo {
    title;
    url;
    constructor(title, url) {
        this.title = title;
        this.url = url;
    }
}
const PlayableRegularVide = Playable(RegularVideo);
const PlayablePremiumVideo = Playable(PremiumVideo);
const PlayableLiveVideo = Playable(LiveVideo);
//test
const regularVideoTest = new PlayableRegularVide("Regular video", "some url");
regularVideoTest.duration = 1000;
regularVideoTest.currentTime = 100;
console.log(regularVideoTest.getCurrentTime());
