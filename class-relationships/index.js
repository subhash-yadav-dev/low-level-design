// ===================================Association====================================
/**
 * association between classes can vary depending on how object are connected and in which direction information flow
 * directionality => who knows about whom
 * multiplicity => how many objects are connected 
 * 
 * => directionality two type
 * unidirectional => only one class is aware of or holds a reference to other class
 * bidirectional => both classes are aware of each other. each class holds a reference to the other
 * multiplicity => it define how many instance of one class can be associated with instance of another class. it have type
 * 
 * one to one => each object of one class linked to one object of the other class example 
 * each user has exactly one profile  and each profile belong to one user
 * 
 * one to many => one object of class is linked to multiple object of another class
 * example 
 * project can have many issue but each issue belong to one project
 * 
 * many to many ==> multiple object from one class are assosiated with multiple object from another class
 * example
 * user can be member of multiple group and group can have multiple user
 */

// example unidirectional
class paymentGateway {
    processPayment(amount){
        console.log(`Processing payment of ${amount}`);
        
    }
}

class Order {
    #gateway
    constructor(gateway){
        this.#gateway = gateway
    }

    checkout(){
        this.#gateway.processPayment(100)
    }
}



// example bidirectional
class Developer {
    #team
    constructor(name){
        this.name = name
    };

    setTeam(team){
        this.#team = team
    }
    getTeam(){
        return this.#team
    }
}

class Team {
    #developers = [];
    constructor(name){
        this.name = name
    };

    addDeveloper(dev){
        this.#developers.push(dev);
        dev.setTeam(this)
    }
    getDev(){
        return this.#developers
    }
}

const order = new Order(new paymentGateway())
order.checkout(100)
const dev = new Developer('jhon')
const team = new Team('fsd')
team.addDeveloper(dev)

// one to one relation

class Profile {
    #user

    setUser(user) {
        this.#user = user;
    }
}

class User {
    #profile;

    setProfile(profile) {
        this.#profile = profile;
        profile.setUser(this);
    }
}

// one to many  relation
class Issue{
    #project
    setProject(project){
        this.#project = project
    }
}

class Project{
    #issues = []
    addIssue(issue){
        this.#issues.push(issue)
        issue.setProject(this)
    }
}

// many to many relationship
 class User {
    #groups = []
 }

 class Group {
    #users = []
 }


/**
 * Association => they know each other
 * they just work together when needed
 * real world analogy:-
 * a teacher teaches a student
 * both exist independently - if the teacher quits , the student still exists
 */

class Teacher {
    constructor(name){
        this.name = name
    }

    teach(student){
        console.log(`${this.name} teaches ${student.name}`)
    }
}

class Student{
    constructor(name){
        this.name = name
    }
}

const teacher = new Teacher("carla")
const student = new Student("jamie")
teacher.teach(student)

// ===================================Aggregation====================================

/**
 * when the relationship is bit tighter and what if one class represent a whole and another represent
 * a part of whole
 * 
 * => aggregation is weak form of the whole part relationship where one class contain reference to other class object.
 * but part object can exist independently of the whole
 * whole does not own the part
 * part can be shared multiple wholes
 */

/**
 * Aggregation => has-a but can live without it
 * one object contain another object and contained one still exist when one object deleted or changed
 * Analogy
 * a department has teacher, but teacher can exist even if the department is closed or changed
 */

class TeacherA{
    constructor(name){
        this.name = name
    }
}

class Department{
    constructor(name){
        this.name = name;
        this.teacher = [] // has-a relationship
    }

    addTeacher(teacher){
        this.teacher.push(teacher)
    }
}

const t1 = new TeacherA("Alice");
const t2 = new TeacherA("Bob");

const dept = new Department("Computer Science");
dept.addTeacher(t1);
dept.addTeacher(t2);

//===============================Composition==================


/**
 * Composition => has-a and own it completely
 * one class create and controls  the lifecycle of the other
 * if the parent dies, the child goes with it
 * 
 * Analogy
 * a car has an engine.
 * if the car is destroyed. the engine has no independent purpose anymore
 * 
 * => when you use composition 
 * this object is composed of other object
 * and if the container goes away so do it parts
 */

class Engine {
    constructor(type){
        this.type = type
    }

    start(){
        console.log(`${this.type} engine started`)
    }
}

class Car {
    constructor(model){
        this.model = model;
        this.engine = new Engine("Petrol") // created inside - composition
    }
    startCar(){
        this.engine.start();
        console.log(`${this.model} is running`)
    }
}

const car = new Car("Honda City");
car.startCar();

// ===================================Dependency====================================
/**
 * when a class needs to use another class for a moment to get a job done, without need to hold it forever.
 * 
 * association , aggregation, composition , dependency is not structural. it does not imply long term relationship.
 * it reflect one time interaction. by method parameter, local variable, or return type.
 * 
 * Dependency exist when one class relies on another class to fullfill a responsibility.
 * but without retaining a permanent reference
 * this typically happens when 
 * => class accept another class as method parameter.
 * => class initiate or use another class inside method
 * => class return object of another class from a method
 */

class Document {
    #content

    constructor(content){
        this.#content = content
    };

    getContent(){
        return this.#content
    }
}

class Printer {
    print(document){ // dependency : Document
        console.log(`Printing: ${document.getContent()}`)
    }
}

// recognizing Dependency in code
// => pass dependency into a method when it need
let resume = new Document('Resume')
let printObj = new Printer()
printObj.print(resume)

//=> class field/instance variables
// dependency is held as field often for repeated use.

/**
 * class PaymentService {
        private paymentGateway: PaymentGateway | null = null;
    }
 */

// => as constructor parameter
// the dependency is provided when the object is created. this is foundation for 
// dependency injection and highly preferred

class Sender {
    send(message){

    }
}

class Notification extends Sender{ // here you can used in ts => extends => implements
    #sender

    constructor(sender){
        this.#sender = sender // inject dependency
    }

    notifyUser(message){
        this.#sender.send(message)
    }

}