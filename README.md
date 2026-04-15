# Elevator System Simulation

This project is a JavaScript-based simulation of an elevator system, built as part of a technical assessment. It follows a Test-Driven Development (TDD) approach and focuses on clean code, system design, and efficient state management.

## 🚀 Features

- Handles multiple elevator requests
- Supports dynamic pickup and drop-off during movement
- First-come, first-served request handling
- Tracks total floors traversed and number of stops
- Simulates real-world elevator behavior
- Automatically returns to lobby based on time conditions

## 🧠 Core Concepts

This project demonstrates:

- Object-Oriented Programming (OOP)
- State management and simulation logic
- Queue handling (FIFO)
- Conditional and loop-based system flow
- Test-driven development (Mocha)

## 🏗️ Architecture

The system is composed of two main classes:

### Elevator
- Manages current floor, requests, and riders
- Handles movement logic (up/down)
- Processes pickups and drop-offs dynamically
- Tracks efficiency metrics

### Person
- Represents a user request
- Contains current floor and destination floor

## 🔄 Elevator Flow


Request → Move → Pickup → Move → Drop-off → Repeat


The system dynamically updates its state during movement, allowing it to pick up and drop off multiple riders efficiently.

## 🧪 Testing

The project uses **Mocha** for testing.

To run tests:

```bash
npm install
npm test


📊 Completed Levels
✅ Level 1: Basic elevator and person classes
✅ Level 2: Movement and testing
✅ Level 3: Tracking stops and floors traversed
✅ Level 4: Multiple rider support
✅ Level 5: First-come, first-served logic
✅ Level 6: Return-to-lobby behavior


📌 Notes
The system includes dynamic pickup/drop-off during movement, improving realism beyond basic requirements.
The implementation prioritizes clarity, correctness, and maintainability.

```

👨‍💻 Author
Lance Rhenier Ancheta
Portfolio: https://otakucoderx.tech

GitHub: https://github.com/OtakuCoder024
