/*
Static Polymorphism (Compile-time polymorphism) in real life says that
the same action can behave differently depending on the input parameters.
For example, a Manual car can accelerate by a fixed amount or by a
specific amount you request.

Note: JavaScript does not have traditional method overloading by signature,
so we simulate it using optional parameters.
*/

class ManualCar {
    #brand;
    #model;
    #isEngineOn;
    #currentSpeed;
    #currentGear;

    constructor(brand, model) {
        this.#brand = brand;
        this.#model = model;
        this.#isEngineOn = false;
        this.#currentSpeed = 0;
        this.#currentGear = 0;
    }

    startEngine() {
        this.#isEngineOn = true;
        console.log(`${this.#brand} ${this.#model} : Engine started.`);
    }

    stopEngine() {
        this.#isEngineOn = false;
        this.#currentSpeed = 0;
        console.log(`${this.#brand} ${this.#model} : Engine turned off.`);
    }

    // Simulating overloaded accelerate() - Static Polymorphism
    accelerate(speed) {
        if (!this.#isEngineOn) {
            console.log(`${this.#brand} ${this.#model} : Cannot accelerate! Engine is off.`);
            return;
        }
        const increment = speed === undefined ? 20 : speed;
        this.#currentSpeed += increment;
        console.log(`${this.#brand} ${this.#model} : Accelerating to ${this.#currentSpeed} km/h`);
    }

    brake() {
        this.#currentSpeed -= 20;
        if (this.#currentSpeed < 0) this.#currentSpeed = 0;
        console.log(`${this.#brand} ${this.#model} : Braking! Speed is now ${this.#currentSpeed} km/h`);
    }

    shiftGear(gear) {
        this.#currentGear = gear;
        console.log(`${this.#brand} ${this.#model} : Shifted to gear ${this.#currentGear}`);
    }
}

// Main
const myManualCar = new ManualCar("Suzuki", "WagonR");
myManualCar.startEngine();
myManualCar.accelerate();
myManualCar.accelerate(40);
myManualCar.brake();
myManualCar.stopEngine();
