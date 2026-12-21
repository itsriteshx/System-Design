/*
Dynamic Polymorphism in real life says that 2 Objects coming from same
family will respond to same stimulus differently. Like in real world Manual
car and Electric car will respond to accelerate() differently.
*/

class Car {
    constructor(brand, model) {
        if (new.target === Car) {
            throw new Error("Car is abstract and cannot be instantiated directly.");
        }
        this.brand = brand;
        this.model = model;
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
        throw new Error("accelerate() must be implemented"); // Abstract method
    }

    brake() {
        throw new Error("brake() must be implemented"); // Abstract method
    }
}

class ManualCar extends Car {
    #currentGear;

    constructor(brand, model) {
        super(brand, model);
        this.#currentGear = 0;
    }

    // Specialized method for Manual Car
    shiftGear(gear) {
        this.#currentGear = gear;
        console.log(`${this.brand} ${this.model} : Shifted to gear ${this.#currentGear}`);
    }

    // Overriding accelerate - Dynamic Polymorphism
    accelerate() {
        if (!this.isEngineOn) {
            console.log(`${this.brand} ${this.model} : Cannot accelerate! Engine is off.`);
            return;
        }
        this.currentSpeed += 20;
        console.log(`${this.brand} ${this.model} : Accelerating to ${this.currentSpeed} km/h`);
    }

    // Overriding brake - Dynamic Polymorphism
    brake() {
        this.currentSpeed -= 20;
        if (this.currentSpeed < 0) this.currentSpeed = 0;
        console.log(`${this.brand} ${this.model} : Braking! Speed is now ${this.currentSpeed} km/h`);
    }
}

class ElectricCar extends Car {
    #batteryLevel;

    constructor(brand, model) {
        super(brand, model);
        this.#batteryLevel = 100;
    }

    // Specialized method for Electric Car
    chargeBattery() {
        this.#batteryLevel = 100;
        console.log(`${this.brand} ${this.model} : Battery fully charged!`);
    }

    // Overriding accelerate - Dynamic Polymorphism
    accelerate() {
        if (!this.isEngineOn) {
            console.log(`${this.brand} ${this.model} : Cannot accelerate! Engine is off.`);
            return;
        }
        if (this.#batteryLevel <= 0) {
            console.log(`${this.brand} ${this.model} : Battery dead! Cannot accelerate.`);
            return;
        }
        this.#batteryLevel -= 10;
        this.currentSpeed += 15;
        console.log(`${this.brand} ${this.model} : Accelerating to ${this.currentSpeed} km/h. Battery at ${this.#batteryLevel}%.`);
    }

    // Overriding brake - Dynamic Polymorphism
    brake() {
        this.currentSpeed -= 15;
        if (this.currentSpeed < 0) this.currentSpeed = 0;
        console.log(`${this.brand} ${this.model} : Regenerative braking! Speed is now ${this.currentSpeed} km/h. Battery at ${this.#batteryLevel}%.`);
    }
}

// Main
const myManualCar = new ManualCar("Suzuki", "WagonR");
myManualCar.startEngine();
myManualCar.accelerate();
myManualCar.accelerate();
myManualCar.brake();
myManualCar.stopEngine();

console.log("----------------------");

const myElectricCar = new ElectricCar("Tesla", "Model S");
myElectricCar.startEngine();
myElectricCar.accelerate();
myElectricCar.accelerate();
myElectricCar.brake();
myElectricCar.stopEngine();
