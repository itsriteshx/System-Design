# Lecture 1: OOPs Basics for System Design

## Why OOPs in System Design (LLD)?
Low-Level Design is about organizing code so it is **modular, extensible, and easy to maintain** as features grow.

## The 4 Pillars (Mapped to JavaScript)

### 1. Abstraction
- **Idea:** Show only *what* an object does, hide *how* it does it.
- **In JS:** JS has no `abstract` keyword, so we use a base class that:
  - Blocks direct instantiation (`if (new.target === Car) throw ...`)
  - Defines methods that throw `"must be implemented by subclass"`

### 2. Encapsulation
- **Idea:** Bundle data + methods together and restrict direct access to internal state.
- **In JS:** Use private fields (`#brand`, `#currentSpeed`) and expose controlled getters/setters instead of letting external code mutate properties directly.

### 3. Inheritance
- **Idea:** Share common properties and behavior from a parent class to child classes (`extends`, `super`).
- **Example:** `SportsCar extends Car` and `ElectricCar extends Car`.

### 4. Polymorphism
- **Idea:** Same interface, different behavior depending on the object.
- **Example:** Calling `car.startEngine()` and `car.accelerate()` on an array of different `Car` subclasses runs each subclass's own implementation.

## Code
Run the Lecture 1 example:
```bash
node 01-oops-basics/index.js
```
