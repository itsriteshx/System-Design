/**
 * Lecture 1: OOPs Basics in JavaScript for System Design (LLD)
 * Pillars: Abstraction, Encapsulation, Inheritance, Polymorphism
 */

// 1. ABSTRACTION & ENCAPSULATION
// Base class acting like an abstract class (JS doesn't have an `abstract` keyword)
class Car {
  // `#` makes fields truly private (Encapsulation)
  #brand;
  #model;
  #currentSpeed = 0;

  constructor(brand, model) {
    if (new.target === Car) {
      throw new Error("Car is abstract and cannot be instantiated directly.");
    }
    this.#brand = brand;
    this.#model = model;
  }

  getBrand() {
    return this.#brand;
  }

  getModel() {
    return this.#model;
  }

  getCurrentSpeed() {
    return this.#currentSpeed;
  }

  // Protected-style helper for subclasses
  _setSpeed(speed) {
    if (speed < 0) throw new Error("Speed cannot be negative");
    this.#currentSpeed = speed;
  }

  // Abstract methods: subclasses MUST implement these
  startEngine() {
    throw new Error("startEngine() must be implemented by subclass");
  }

  accelerate() {
    throw new Error("accelerate() must be implemented by subclass");
  }

  stopEngine() {
    this._setSpeed(0);
    console.log(`${this.#brand} ${this.#model}: Engine stopped.`);
  }
}

// 2. INHERITANCE & 3. POLYMORPHISM
class SportsCar extends Car {
  startEngine() {
    console.log(`${this.getBrand()} ${this.getModel()}: Roars to life!`);
  }

  accelerate() {
    this._setSpeed(this.getCurrentSpeed() + 40);
    console.log(`${this.getBrand()} ${this.getModel()}: Speed -> ${this.getCurrentSpeed()} km/h`);
  }
}

class ElectricCar extends Car {
  startEngine() {
    console.log(`${this.getBrand()} ${this.getModel()}: Silently powered on.`);
  }

  accelerate() {
    this._setSpeed(this.getCurrentSpeed() + 25);
    console.log(`${this.getBrand()} ${this.getModel()}: Speed -> ${this.getCurrentSpeed()} km/h`);
  }
}

// --- Demo (Polymorphism: same interface, different behavior) ---
const garage = [
  new SportsCar("Porsche", "911"),
  new ElectricCar("Tesla", "Model 3"),
];

for (const car of garage) {
  car.startEngine();
  car.accelerate();
  car.accelerate();
  car.stopEngine();
  console.log("---");
}
