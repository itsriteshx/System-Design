# Lecture 01 Notes: Introduction to Low-Level Design (LLD)

## 1. What is Low-Level Design (LLD)?

**Definition:** Designing the internal structure ("skeleton") of an application by identifying classes/objects, their relationships, data flows, and how DSA solutions plug into this structure.

- **DSA:** Solves isolated problems (e.g., *"find shortest path in an array/graph"*) using algorithms like binary search, quicksort, Dijkstra's, heaps, etc.
- **LLD:** Determines which objects/entities exist in the system and how they interact, then applies DSA inside that structure.

---

## 2. Illustrative Story: Two Approaches to Building "QuickRide"

**Scenario:** Build a ride-booking app (**QuickRide**) like Uber/Ola.

### Anurag's DSA-First Approach
1. **Problem decomposition:**
   - Map city intersections to graph nodes, roads to edges.
   - Use Dijkstra's algorithm to compute shortest route.
   - Use a min-heap (priority queue) to match riders to closest drivers.
2. **Gaps:**
   - No identification of classes/entities (`User`, `Rider`, `Location`, `Notification`, `Payment`).
   - Omits data security (e.g., masking phone numbers).
   - Missing integration points (notifications, payment gateways).
   - No consideration for scaling to millions of users.

### Maurya's LLD-First Approach
1. **Identify Core Entities (Classes/Objects):**
   - `User` (base) -> `Rider`, `Driver`
   - `Location` (latitude, longitude)
   - `Ride` (links Rider, Driver, Pickup, Drop, Status, Fare)
   - `NotificationService` (SMS/Push updates)
   - `PaymentService` (UPI, Card, Wallet)
2. **Define Relationships & Data Flow:**
   - A `Rider` requests a `Ride` from `pickupLocation` to `dropLocation`.
   - `RideMatchingService` uses **DSA** (min-heap / spatial index) to pick the nearest available `Driver`.
   - `RouteService` uses **DSA** (Dijkstra's / A*) to compute the shortest path & ETA.
   - `NotificationService` & `PaymentService` integrate cleanly without cluttering the routing logic.
3. **Why this wins:**
   - Modular, secure (encapsulates sensitive fields like phone numbers), testable, and easy to extend when new features (like Surge Pricing or Promo Codes) are added.

---

## 3. Key Takeaway
> **DSA is a tool inside LLD.** First design the **entities, relationships, and boundaries** (LLD), then plug in **algorithms & data structures** (DSA) where needed.

## Code
See [index.js](./index.js) for a JavaScript skeleton of Maurya's LLD-first **QuickRide** structure:
```bash
node "Lecture 01/index.js"
```
