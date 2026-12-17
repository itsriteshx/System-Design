/**
 * Lecture 01: QuickRide (LLD-First Skeleton in JavaScript)
 * Shows how entities, relationships, and DSA plug together cleanly.
 */

class Location {
  constructor(lat, lng) {
    this.lat = lat;
    this.lng = lng;
  }

  distanceTo(other) {
    // Simplified Euclidean distance (DSA/routing plugs in here)
    return Math.hypot(this.lat - other.lat, this.lng - other.lng);
  }
}

class User {
  #phone; // Encapsulated for privacy/security

  constructor(id, name, phone) {
    this.id = id;
    this.name = name;
    this.#phone = phone;
  }

  getMaskedPhone() {
    return `******${this.#phone.slice(-4)}`;
  }
}

class Rider extends User {}

class Driver extends User {
  constructor(id, name, phone, vehicle, location) {
    super(id, name, phone);
    this.vehicle = vehicle;
    this.location = location;
    this.isAvailable = true;
  }
}

class NotificationService {
  send(user, message) {
    console.log(`[Notify -> ${user.name} (${user.getMaskedPhone()})]: ${message}`);
  }
}

class PaymentService {
  processPayment(rider, amount) {
    console.log(`[Payment]: Charged ₹${amount} to ${rider.name}`);
    return true;
  }
}

class RideMatchingService {
  // DSA (e.g., min-heap / nearest-neighbor) plugs in here
  findNearestDriver(drivers, pickupLocation) {
    let bestDriver = null;
    let minDist = Infinity;

    for (const driver of drivers) {
      if (!driver.isAvailable) continue;
      const dist = driver.location.distanceTo(pickupLocation);
      if (dist < minDist) {
        minDist = dist;
        bestDriver = driver;
      }
    }
    return bestDriver;
  }
}

class Ride {
  constructor(rider, driver, pickup, drop, fare) {
    this.rider = rider;
    this.driver = driver;
    this.pickup = pickup;
    this.drop = drop;
    this.fare = fare;
    this.status = "REQUESTED";
  }

  start() {
    this.status = "IN_PROGRESS";
    this.driver.isAvailable = false;
  }

  complete(paymentService, notificationService) {
    this.status = "COMPLETED";
    this.driver.isAvailable = true;
    paymentService.processPayment(this.rider, this.fare);
    notificationService.send(this.rider, `Ride completed! Fare: ₹${this.fare}`);
  }
}

// --- Demo ---
const rider = new Rider("R1", "Ritesh", "9876543210");
const drivers = [
  new Driver("D1", "Amit", "9111111111", "Swift", new Location(12.97, 77.59)),
  new Driver("D2", "Rahul", "9222222222", "Dzire", new Location(12.91, 77.64)),
];

const pickup = new Location(12.96, 77.60);
const drop = new Location(12.93, 77.62);

const matcher = new RideMatchingService();
const notifier = new NotificationService();
const payments = new PaymentService();

const nearestDriver = matcher.findNearestDriver(drivers, pickup);
if (nearestDriver) {
  const ride = new Ride(rider, nearestDriver, pickup, drop, 220);
  ride.start();
  notifier.send(rider, `Driver ${nearestDriver.name} (${nearestDriver.vehicle}) is on the way!`);
  ride.complete(payments, notifier);
}
