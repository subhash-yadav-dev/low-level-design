/**
 * oop is object oriented programming it just way to organized the code around real world ideas
 */

/**
 * Class => class is blueprint for creating object. its have attribute (state) methods (function)
 */


class Employee {
    // attribute(state)
    #name 
    #age
    #address

    constructor(name, age, address){
        this.#name = name;
        this.#age = age;
        this.#address = address
    }
    // method (function)
    setName(name){
        this.#name = name
    }

    setAge(age){
        this.#age = age
    }
}

/**
 * Object => is an instance of a class, something you can interact with state, store data in 
 * and invoke methods
 */

// jame is instance(build by the class) of class 
const jame = new Employee('jame',20,'9th street')

/**
 * Encapsulation => keep things that belong together 
 * its mean bundling data and methods that operate on that data in one unit
 */

class BankAccount {
    #balance = 0; // private

    deposit(amount){
        this.#balance += amount
    }

    getBalance(){
        return this.#balance
    }
}
const trailBank = new BankAccount()
trailBank.deposit(100)
console.log('balance',trailBank.getBalance())

/**
 * Abstraction => hiding complexity + showing Essentials
 * it is process of hiding complex internal implementation details and exposing only relevant things to outside world.
 */

//PaymentProcessor it just template for the creating another payment method build
class PaymentProcessor {
    pay(amount){
        throw new Error("method not implement")
    }
};

class PaypalProcessor extends PaymentProcessor {
    pay(amount){
        return `Paid ₹${amount} using paypal`
    }
}

const processor = new PaypalProcessor();
processor.pay(500);

/**
 * Inheritance => Reuse instead of repeating.
 * it allow one class to use properties and method of another class
 */

class Vehicle {
    move() {
        console.log("vehicle moving")
    }
}

class Car extends Vehicle {
    honk(){
        console.log("car honking...")
    }
}

const honda = new Car()
honda.honk()
honda.move()

/**
 * polymorphism => many forms , one interface
 * difference classes can respond to the same method in their own way
 */

class Animal {
    speak(){
        console.log('some sound')
    }
}

class Dog extends Animal {
    speak(){
        console.log("WOOF")
    }
}

class Cat extends Animal {
  speak() { console.log("Meow!"); }
}

const animals = [new Dog(), new Cat()];
animals.forEach(a => a.speak());

/**
 * interface => it kinda contract , not code
 * it says what object should look like- the shape but not how it work
 * 
 * 
 * interface PaymentProcessor{
 *      pay(amount:number):void
 * }
 * 
 * any class that claim to be a paymentprocessor must have pay() method that take a number
 * 
 * class PayPalProcessor implements PaymentProcessor {
        pay(amount: number) {
            console.log(`Paid ₹${amount} using PayPal`);
        }
    }
 */



/**
 * 
 * Enum — a list of named constants
    Enums define a group of related values with clear names. 
    Instead of using raw strings or numbers everywhere, you give them meaning.

    enum PaymentStatus {
        Pending = "PENDING",
        Completed = "COMPLETED",
        Failed = "FAILED"
    }

 */