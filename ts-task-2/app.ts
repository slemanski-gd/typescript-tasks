// 1. Create an enum that would fit as argument for the given function:
enum Animal {
  Dog,
  Cat,
  Bird,
  Fish,
  Other,
}

function makeAnimalSound(type: Animal) {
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
} as const;

type AnimalType = (typeof AnimalType)[keyof typeof AnimalType];

type Pet = {
  name: string;
  age: number;
  type: AnimalType;
};

function getPetDescription(pet: Pet) {
  const animal = AnimalType[pet.type];
  return `${pet.name} is a ${animal.toLowerCase()} that is ${
    pet.age
  } years old.`;
}

const myPet: Pet = {
  name: "Fluffy",
  age: 5,
  type: AnimalType.Cat,
};

console.log(getPetDescription(myPet));

// 3. Add an interface that would cover the structure of the given object(reuse the type from the previous task):
interface IPetOwner {
  name: string;
  age: number;
  pets: Pet[];
}

function getPetOwnerDescription(owner: IPetOwner) {
  const pets = owner.pets.map((pet) => {
    const animal = AnimalType[pet.type];
    return `${pet.name} the ${animal.toLowerCase()}`;
  });
  return `${owner.name} is ${owner.age} years old and has ${
    pets.length
  } pets: ${pets.join(", ")}.`;
}

const myPetOwner: IPetOwner = {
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
const myPets: Pet[] = [
  { name: "Max", age: 3, type: AnimalType.Dog },
  { name: "Fluffy", age: 1, type: AnimalType.Cat },
  { name: "Tweety", age: 2, type: AnimalType.Bird },
];

const mapPetNames = <T extends { name: string }>(pets: T[]) =>
  pets.map((pet) => pet.name);

const petNames = mapPetNames(myPets);
console.log(petNames); // ['Max', 'Fluffy', 'Tweety']
/* ******************************************************************************************************************************** */
function myPrint<T>(arg: T) {
  console.log(arg);
}

myPrint("hello");
myPrint(42);
myPrint(true);
/* ******************************************************************************************************************************** */
function firstElement<T>(arr: T[]) {
  return arr[0];
}

const numbers = [1, 2, 3, 4, 5];
const firstNumber = firstElement(numbers); // firstNumber is of type number

const strings = ["apple", "banana", "orange"];
const firstString = firstElement(strings); // firstString is of type string
/* ******************************************************************************************************************************** */
interface Pair<F, S> {
  first: F;
  second: S;
}
let pair1: Pair<string, number> = { first: "one", second: 1 };
let pair2: Pair<() => void, unknown[]> = { first: () => {}, second: [] };
let pair3: Pair<boolean, { x: number }> = { first: true, second: { x: 1 } };

// 5. Create a decorator '@log' that would print given message:
function log(value: any, context: ClassMethodDecoratorContext) {
  const originalMethod = value;
  return function (this: unknown, ...args: any[]) {
    console.log(
      `Calling ${String(context.name)} with arguments: ${JSON.stringify(args)}`
    );
    const result = originalMethod.apply(this, args);
    console.log(`Result:`, result);
    return result;
  };
}

class MyClass {
  @log
  myMethod(arg1: number, arg2: number) {
    return arg1 + arg2;
  }
}

const myObj = new MyClass();
myObj.myMethod(2, 3);

// Result:
// Calling myMethod with arguments: [2, 3]
// Result: 5

// 6. Create a mixin that will add the ability to play, pause, and stop a video, as well as to show its duration and current playback time.
/*
  -Create a TypeScript mixin named Playable that will add the functionality to a video class:
    -duration
    -currentTime
    -play()
    -pause()
    -stop()
    -getDuration()
    -getCurrentTime()
  -Create instances of each video class and test their Playable functionality by calling the methods and displaying their properties.
  */

type Constructor = new (...args: any[]) => {};

function Playable<TBase extends Constructor>(Base: TBase) {
  return class extends Base {
    duration: number = 0;
    currentTime: number = 0;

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
  title: string;
  url: string;

  constructor(title: string, url: string) {
    this.title = title;
    this.url = url;
  }
}

class PremiumVideo {
  title: string;
  url: string;

  constructor(title: string, url: string) {
    this.title = title;
    this.url = url;
  }
}

class LiveVideo {
  title: string;
  url: string;

  constructor(title: string, url: string) {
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

// 7. Apply typescript utility types to the given type:
/*
    -Create a new type from the given one
        -where all the properties are optional
        -where all the properties are required
        -where all the properties are readonly
        -with only properties specified: name, age, isStudent, hobbies
        -with the specified properties omited: job, phoneNumbers, birthday
        -union type where values are given type's keys
    -
  */
type MyType = {
  name: string;
  age: number;
  isStudent: boolean;
  hobbies: string[];
  address: {
    street: string;
    city: string;
    country: string;
  };
  email?: string;
  job?: {
    title: string;
    company: string;
    salary: number;
  };
  phoneNumbers: Map<string, string>;
  birthday: Date;
};

type MyTypeAllOptional = Partial<MyType>;
type MyTypeAllRequired = Required<MyType>;
type MyTypeAllReadonly = Readonly<MyType>;
type MyTypePicked = Pick<MyType, "name" | "age" | "isStudent" | "hobbies">;
type MyTypeOmmited = Omit<MyType, "job" | "phoneNumbers" | "birthday">;
type KeysOfMyType = keyof MyType;
