# System Design (LLD + HLD) & SESD Study Roadmap

A complete, step-by-step sequence combining my **LLD track**, **HLD playlists**, **real-world case studies**, **outage stories**, and **Java prep** for next semester's SESD course.

---

## Full Sequence Roadmap

### Phase 1 — Foundations & Quick Visual Wins (Week 1)
Build strong intuition fast before diving deep into code.
- [x] **Lecture 01** — What is LLD? DSA vs LLD & QuickRide Case Study (`LLD/Lecture 01/Notes.pdf`)
- [x] **Lecture 02** — Abstraction & Encapsulation (`LLD/Lecture 02/`)
- [x] **Lecture 03** — Inheritance & Polymorphism (`LLD/Lecture 03/`)
- [ ] Read **[How DNS Works](https://howdns.works/)** (comic)
- [ ] Read **[How HTTPS Works](https://howhttps.works/)** (comic)
- [ ] Read **[The S.O.L.I.D Principles in Pictures](https://medium.com/backticks-tildes/the-s-o-l-i-d-principles-in-pictures-b34ce2f1e898)** before starting SOLID lectures
- [ ] Start basic **Java syntax** (classes, `extends`, `implements`, `ArrayList`, `HashMap`)

---

### Phase 2 — Core Low-Level Design (Main Track)
Follow the **[LLD Full YouTube Playlist](https://www.youtube.com/playlist?list=PLQEaRBV9gAFvzp6XhcNFpk1WdOcyVo9qT)** lecture by lecture:
- [ ] **UML Diagrams** — Class relationships (Association, Aggregation, Composition)
- [ ] **SOLID Principles** — SRP, OCP, LSP, ISP, DIP
- [ ] **Creational Patterns** — Singleton, Factory, Abstract Factory, Builder
- [ ] **Structural Patterns** — Adapter, Decorator, Facade, Proxy, Composite
- [ ] **Behavioral Patterns** — Strategy, Observer, Command, State, Chain of Responsibility
- [ ] *Bonus:* Rewrite 2–3 key patterns in **Java** to stay ahead for SESD

---

### Phase 3 — Core High-Level Design (Parallel, Complete HLD — 40 Videos)
Watch **[designKarle Playlists](https://www.youtube.com/@designKarle/playlists)** in this exact order:
1. **`The Ultimate System Design Playlist` (22 videos)** — Core HLD concepts
2. **`Capacity Estimations / Back-of-the-Envelope` (2 videos)** — QPS, storage, bandwidth
3. **`System Design Playlist (HLD)` (16 videos)** — Real-world case studies

*(Skip designKarle's duplicate `Low Level Design (28)` & `Design Patterns (23)` playlists — use the main LLD playlist above instead.)*

**One-Shot Shortcut:**
- [ ] **[System Design Complete Course — 10+ Hours (Hindi + English)](https://www.youtube.com/watch?v=5XmZK5fls5w)** (Caching, CAP Theorem, Consistent Hashing, Sharding, Scaling & more)

**Core Topics Covered:**
- [ ] Monolith vs Microservices
- [ ] Scaling Fundamentals (Vertical vs Horizontal, 0 → 1M Users)
- [ ] Proxies, Reverse Proxies, API Gateway & Load Balancers (L4 vs L7, algorithms)
- [ ] HTTPS, SSL/TLS Handshake & Networking (HTTP, gRPC, WebSockets)
- [ ] Caching Strategies (Redis, Cache-Aside, Write-Through, LRU/LFU) & CDNs
- [ ] Database Scaling — Indexing, Replication, Partitioning & Sharding
- [ ] Consistent Hashing
- [ ] CAP Theorem & Trade-offs
- [ ] Rate Limiting (Token Bucket, Leaky Bucket, Sliding Window)
- [ ] Message Queues & Event-Driven Architecture (Kafka vs RabbitMQ)

**Weekly 10-min Read (Postmortems & Reliability):**
- [ ] **[Amazon S3 Outage (AWS, 2017)](https://aws.amazon.com/message/41926/)** — One mistyped command took US-EAST-1 down
- [ ] **[GitLab Database Outage (2017)](https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/)** — Prod DB deleted + all 5 backup methods failed
- [ ] **[Knight Capital $460M Loss (US SEC)](https://www.sec.gov/news/press-release/2013-222)** — Bad deployment triggered 4M wrong trades in 45 min
- [ ] **[Chaos Engineering Saved Your Netflix (IEEE Spectrum)](https://spectrum.ieee.org/chaos-engineering-saved-your-netflix)** — Why Netflix kills prod servers on purpose

---

### Phase 4 — Case Studies, Machine Coding & Cloud Basics
Apply everything to real-world systems:
- [ ] Browse **[System Design 101 (ByteByteGo)](https://github.com/ByteByteGoHq/system-design-101)** (visual explainers for Netflix, Uber, Airbnb, Discord)
- [ ] Read **[How Discord Stores Trillions of Messages](https://discord.com/blog/how-discord-stores-trillions-of-messages)** (MongoDB → Cassandra → ScyllaDB)
- [ ] Read **[Sharding & IDs at Instagram](https://instagram-engineering.com/sharding-ids-at-instagram-1cf5a71e5a5c)** (64-bit sortable IDs in Postgres)
- [ ] Watch real-world architecture videos on **[designKarle](https://www.youtube.com/@designKarle/playlists)** (Uber, BookMyShow, Netflix, WhatsApp, Instagram)
- [ ] Build the **[IRCTC Backend Project — 32 Videos](https://youtube.com/playlist?list=PLhNPruYZ0mVOF-poB1cDcU8ICktc_ehxs)** ([GitHub Repo](https://github.com/designkarle/irctc-backend)) — Node.js, PostgreSQL/Prisma, Redis seat locking, Kafka, Docker
- [ ] Practice 3–4 classic LLD problems from **[Awesome Low-Level Design](https://github.com/ashishps1/awesome-low-level-design)** (Parking Lot, Elevator, LRU Cache, BookMyShow)
- [ ] Read **[The Illustrated Children's Guide to Kubernetes (CNCF)](https://www.cncf.io/phippy/)** when starting Docker & deployment

---

## Suggested Daily Routine (~1.5 hrs/day)
| Time | Focus |
| :--- | :--- |
| **45 min** | Main LLD track (1 lecture + code + push to repo) |
| **30 min** | Alternate days: 1 **[designKarle](https://www.youtube.com/@designKarle/playlists)** HLD video **or** **Java** practice |
| **15 min** | 1 comic / outage story / ByteByteGo visual diagram |

---

## All Video Playlists & Java Resources

### YouTube Playlists & Channels
- **LLD Full Course (UML, SOLID, Patterns, Projects):** [YouTube Playlist](https://www.youtube.com/playlist?list=PLQEaRBV9gAFvzp6XhcNFpk1WdOcyVo9qT)
- **HLD, Scaling, Networking & Case Studies (Hindi + English):** [designKarle Playlists](https://www.youtube.com/@designKarle/playlists)
- **System Design Complete Course (10+ Hours One-Shot):** [YouTube Video](https://www.youtube.com/watch?v=5XmZK5fls5w)
- **IRCTC Backend Project (Node.js + Kafka + Docker, 32 Videos):** [YouTube Playlist](https://youtube.com/playlist?list=PLhNPruYZ0mVOF-poB1cDcU8ICktc_ehxs) | [GitHub Repo](https://github.com/designkarle/irctc-backend)
- **Java OOP Deep Dive (Interview & College Prep):** [Kunal Kushwaha — OOP in Java Playlist](https://www.youtube.com/playlist?list=PL9gnSGHSqcno1G3XjUbwzXHL8_EttOuKk)
- **Backend Networking (DNS, TLS/HTTPS, Proxies):** [Hussein Nasser (`@hnasr`)](https://www.youtube.com/@hnasr)
- **Visual System Design & Concepts:** [ByteByteGo](https://github.com/ByteByteGoHq/system-design-101) & freeCodeCamp (*System Design Concepts* / *Gaurav Sen*)
- **HLD Notes & Primer (GitHub):** [donnemartin/system-design-primer](https://github.com/donnemartin/system-design-primer)
- **Additional LLD Code Reference (GitHub):** [designkarle/Low-Level-Design](https://github.com/designkarle/Low-Level-Design)

### Java Tutorials (for SESD)
- **[JAVA Beginner to Advance Series (YouTube Playlist)](https://www.youtube.com/playlist?list=PLQEaRBV9gAFsR15tNo2QLF9d2qc-c018p)** — Core Java, JVM/JDK/JRE, OOPs, Exceptions, Lambdas, Collections & Spring Boot (Hindi + English)
- **[Java Programming MOOC (University of Helsinki)](https://java-programming.mooc.fi/)** — 14 free parts from basics to OOP with auto-graded exercises & certificate
- **[Dev.java Learn (Oracle)](https://dev.java/)** — Official tutorials from basics to Collections & Streams
- **[Exercism Java Track](https://exercism.org/)** — ~160 practice exercises with automated tests & free mentoring
