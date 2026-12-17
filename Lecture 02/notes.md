# Lecture 02 Notes: OOPs Basics for System Design

## Why OOPs in System Design (LLD)?
Low-Level Design is about organizing code so it is **modular, extensible, and easy to maintain** as features grow.

## The 4 Pillars (in C++)

### 1. Abstraction
- **Idea:** Show only *what* an object does, hide *how* it does it.
- **In C++:** Use abstract classes with **pure virtual functions** (`virtual void startEngine() = 0;`) so subclasses must implement them.

### 2. Encapsulation
- **Idea:** Bundle data + methods together and restrict direct access to internal state.
- **In C++:** Use `private` / `protected` access specifiers and expose controlled `public` getters/setters.

### 3. Inheritance
- **Idea:** Share common properties and behavior from a parent (base) class to child (derived) classes (`class SportsCar : public Car`).

### 4. Polymorphism
- **Idea:** Same interface, different behavior depending on the actual object.
- **In C++:**
  - **Compile-time (Static):** Function/Operator overloading.
  - **Runtime (Dynamic):** `virtual` functions overridden (`override`) in derived classes and called via base class pointers/references (`Car*`).
