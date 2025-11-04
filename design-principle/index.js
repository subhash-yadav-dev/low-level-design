
// DRY => don't repeat yourself
/**
 * Don't write the same logic in multiple places.
 * if something changes required, you should update it in only one place 
 */

// Bad example
function calculateCircleArea(radius){
    return 3.14 * radius * radius
}

function calculateCylinderArea(radius , height){
    // formula repeat
    return 2 * 3.14 * radius * radius + 2 * 3.14 * radius * radius 
}

// better

function circleArea(radius){
    return Math.PI * radius * radius
}

function cylinderArea(radius, height){
    return 2 * Math.PI * radius * height + 2 * circleArea(radius)
}
// think like a cook - don't rewrite a recipe each time. reuse it

// KISS => keep it simple, stupid

/**
 * the simplest working solution is usually the best
 * don't make code more complex than it needs to be
 */


// bad example
function isEven(num){
    if(num % 2 == 0){
        return true
    } else {
        return false
    }
}

// better
function isEven(num){
    return num % 2 === 0
}

// memory tip => if you can explain it easily to a 10 year-old , it simple enough

//yagni => you aren't gonna need it

/**
 * Don't add feature or code "just in case"
 * write only what's needed now, not what you think you will need later
 */

// bad example
class User {
    constructor(name){
        this.name = name;
        this.socialMediaAccounts = [] // not used yet
        this.inventory = [] // not used yet
    }
}

// better
class User {
    constructor(name){
        this.name = name
    }
}

//memory tip;- if it not being used today, don't built it. future you can add it later

// Law of demeter => talk only to you friends

/**
 * a class should only talk to its direct friends (its own data or object it directly holds)
 * don't chain too deep - it make code fragile
 */

// bad example
driver.car.engine.start() // driver reaching into car engine directly

// better 
class Engine{
    start(){
        console.log("engine started")
    }
}

class Car{
    constructor(){
        this.engine = new Engine()
    }

    start(){
        this.engine.start()
    }
}

class driver {
    constructor(car){
        this.car = car
    }

    drive(){
        this.car.start() // talk to car , not engine
    }
}

// memory tip => don't gossip - talk to your closed friend, not your friend's friend's friend.

// separation of concerns => each part should have one job

/**
 * split your code so each  part handles a single responsibility.
 * make code easier to test, change and reuse
 */

// bad example

function processOrder(order){
    //validate
    if(!order.items.length) throw new Error("empty order")
    const total = order.items.reduce((t,i)=>t+ i.price, 0)
    console.log(`Email: Your order total is ${total}`);

}

//better
function validateOrder(order){
    if(!order.items.length) throw new Error("empty order")
}

function calculateTotal(order){
    return order.items.reduce((t,i)=>t+ i.price, 0)
}

function sendEmail(total){
    console.log(`Email: Your order total is ${total}`);
}

function processOrder(order){
    validateOrder(order);
    const total = calculateTotal(order)
    sendEmail(total)
}

// memory tip => like a kitchen - cooking, serving, and billing are separate stations

//coupling and cohesion => these two go hand in hand
/**
 * cohesion - how focused a class is on one purpose
 * good cohesion each class does one job
 */

//high cohesion
class InvoiceCalculator {
    calculate(){}
}

// low cohesion
class InvoiceManager {
    calculate(){}
    sendEmail(){}
    backupDatabase(){} // doesn't belong here
}

// memory tip => cohesion = focus

//coupling - how tightly classes depend on each other
//low coupling => classes can change independently

// bad (high coupling)
class Report{
    constructor(printer){
        this.printer = printer
    }
    print(){
        this.printer.printHTML(this.data) // depend on exact print method
    }
}

//better (low coupling
class Report{
    constructor(printer){
        this.printer = printer
    }

    print(){
        this.printer.print(this.data) // only cares about a print interface
    }
}

// memory tip => Coupling = connection strength. Loose is good.


// composing objects (vs inheritance)

/**
 * combining small objects over making deep inheritance tree.
 * has-a is usually better than is-a
 * 
 */

// bad example
class Bird{
    fly(){
        console.log("flying")
    }
}

class Penguin extends Bird{ // wrong - penguins can't fly

}

// better

class FlyBehavior {
  fly() { console.log("Flying high"); }
}

class NoFlyBehavior {
  fly() { console.log("Cannot fly"); }
}

class Bird {
  constructor(flyBehavior) {
    this.flyBehavior = flyBehavior;
  }

  tryToFly() {
    this.flyBehavior.fly();
  }
}

const sparrow = new Bird(new FlyBehavior());
const penguin = new Bird(new NoFlyBehavior());

sparrow.tryToFly(); // Flying high
penguin.tryToFly(); // Cannot fly

// memory tips => don't build tall family trees- build small lego blocks and join them