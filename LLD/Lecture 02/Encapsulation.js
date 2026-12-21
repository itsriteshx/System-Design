/*
Encapsulation says 2 things:
1. An Object's Characteristics and its behaviour are encapsulated together
   within that Object.
2. All the characteristics or behaviours are not for everyone to access.
   Object should provide data security.

We follow above 2 pointers about Object of real world in programming by:
1. Creating a class that acts as a blueprint for Object creation. Class contains
   all the characteristics (class variables) and behaviour (class methods) in one block,
   encapsulating it together.
2. We use private fields (`#field`) in JS to provide data security to the class members.
*/
class SportsCar {
    #brand;
    #model;
    #isEngineOn;
    #currentSpeed;
    #currentGear;

    // Introduce new variable to explain setters
    #tyreCompany;

    constructor(b, m) {
        this.#brand = b;
        this.#model = m;
        this.#isEngineOn = false;
        this.#currentSpeed = 0;
        this.#currentGear = 0;
        this.#tyreCompany = "MRF";
    }

    getSpeed() {
        return this.#currentSpeed;
    }

    getTyreCompany() {
        return this.#tyreCompany;
    }

    setTyreCompany(tyreCompany) {
        this.#tyreCompany = tyreCompany;
    }

    startEngine() {
        this.#isEngineOn = true;
        console.log(`${this.#brand} ${this.#model} : Engine starts with a roar!`);
    }

    shiftGear(gear) {
        if (!this.#isEngineOn) {
            console.log(`${this.#brand} ${this.#model} : Engine is off! Cannot Shift Gear.`);
            return;
        }
        this.#currentGear = gear;
        console.log(`${this.#brand} ${this.#model} : Shifted to gear ${this.#currentGear}`);
    }

    accelerate() {
        if (!this.#isEngineOn) {
            console.log(`${this.#brand} ${this.#model} : Engine is off! Cannot accelerate.`);
            return;
        }
        this.#currentSpeed += 20;
        console.log(`${this.#brand} ${this.#model} : Accelerating to ${this.#currentSpeed} km/h`);
    }

    brake() {
        this.#currentSpeed -= 20;
        if (this.#currentSpeed < 0) this.#currentSpeed = 0;
        console.log(`${this.#brand} ${this.#model} : Braking! Speed is now ${this.#currentSpeed} km/h`);
    }

    stopEngine() {
        this.#isEngineOn = false;
        this.#currentGear = 0;
        this.#currentSpeed = 0;
        console.log(`${this.#brand} ${this.#model} : Engine turned off.`);
    }
}

// Main
const mySportsCar = new SportsCar("Ford", "Mustang");

mySportsCar.startEngine();
mySportsCar.shiftGear(1);
mySportsCar.accelerate();
mySportsCar.shiftGear(2);
mySportsCar.accelerate();
mySportsCar.brake();
mySportsCar.stopEngine();

// Setting arbitrary value to speed (throws SyntaxError because #currentSpeed is private):
// mySportsCar.#currentSpeed = 500;
// console.log("Current Speed of My Sports Car is set to", mySportsCar.#currentSpeed);

console.log(`Current Speed of My Sports Car is ${mySportsCar.getSpeed()}`);
