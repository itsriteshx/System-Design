// Base Car class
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

    // Abstract method (JS simulates overloading accelerate() & accelerate(speed) via optional parameter)
    accelerate(speed) {
        throw new Error("accelerate() must be implemented");
    }

    brake() {
        throw new Error("brake() must be implemented");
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

    // Overriding & simulating overloading accelerate at the same time
    accelerate(speed) {
        if (!this.isEngineOn) {
            console.log(`${this.brand} ${this.model} : Cannot accelerate! Engine is off.`);
            return;
        }
        const increment = speed === undefined ? 20 : speed;
        this.currentSpeed += increment;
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

    // Overriding & simulating overloading accelerate at the same time
    accelerate(speed) {
        if (!this.isEngineOn) {
            console.log(`${this.brand} ${this.model} : Cannot accelerate! Engine is off.`);
            return;
        }
        if (this.#batteryLevel <= 0) {
            console.log(`${this.brand} ${this.model} : Battery dead! Cannot accelerate.`);
            return;
        }
        if (speed === undefined) {
            this.#batteryLevel -= 10;
            this.currentSpeed += 15;
        } else {
            this.#batteryLevel -= 10 + speed;
            this.currentSpeed += speed;
        }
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
const myManualCar = new ManualCar("Ford", "Mustang");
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
