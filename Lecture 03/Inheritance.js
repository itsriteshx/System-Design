/*
We know that real world Objects show inheritance relationship where we
have parent object and child object. Child object has all the characteristics
or behaviours that parent has plus some additional characteristics/behaviours.
*/
class Car {
    constructor(b, m) {
        this.brand = b;
        this.model = m;
        this.isEngineOn = false;
        this.currentSpeed = 0;
    }

    // Common methods for All cars
    startEngine() {
        this.isEngineOn = true;
        console.log(`${this.brand} ${this.model} : Engine started.`);
    }

    stopEngine() {
        this.isEngineOn = false;
        this.currentSpeed = 0;
        console.log(`${this.brand} ${this.model} : Engine turned off.`);
    }

    accelerate() {
        if (!this.isEngineOn) {
            console.log(`${this.brand} ${this.model} : Cannot accelerate! Engine is off.`);
            return;
        }
        this.currentSpeed += 20;
        console.log(`${this.brand} ${this.model} : Accelerating to ${this.currentSpeed} km/h`);
    }

    brake() {
        this.currentSpeed -= 20;
        if (this.currentSpeed < 0) this.currentSpeed = 0;
        console.log(`${this.brand} ${this.model} : Braking! Speed is now ${this.currentSpeed} km/h`);
    }
}

class ManualCar extends Car { // Inherits from Car
    #currentGear; // Specific to Manual Car

    constructor(b, m) {
        super(b, m);
        this.#currentGear = 0;
    }

    // Specialized method for Manual Car
    shiftGear(gear) {
        this.#currentGear = gear;
        console.log(`${this.brand} ${this.model} : Shifted to gear ${this.#currentGear}`);
    }
}

class ElectricCar extends Car { // Inherits from Car
    #batteryLevel; // Specific to Electric Car

    constructor(b, m) {
        super(b, m);
        this.#batteryLevel = 100;
    }

    // Specialized method for Electric Car
    chargeBattery() {
        this.#batteryLevel = 100;
        console.log(`${this.brand} ${this.model} : Battery fully charged!`);
    }
}

// Main
const myManualCar = new ManualCar("Suzuki", "WagonR");
myManualCar.startEngine();
myManualCar.shiftGear(1); // specific to manual car
myManualCar.accelerate();
myManualCar.brake();
myManualCar.stopEngine();

console.log("----------------------");

const myElectricCar = new ElectricCar("Tesla", "Model S");
myElectricCar.chargeBattery(); // specific to electric car
myElectricCar.startEngine();
myElectricCar.accelerate();
myElectricCar.brake();
myElectricCar.stopEngine();
