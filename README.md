# NutriScan AI: Smart Decision Food Assistant 🍎🍔

A professional, hackathon-ready health-tech platform that turns food images into personalized health decisions. Built with **Vite, React, TensorFlow.js, No-Setup Backend, and MongoDB (Portable Mode)**.

---

## 🚀 The Problem
Deciphering numerical nutrition labels is difficult and slow in a fast-paced world. People with specific health goals (Diabetes, Gym, Weight Loss) often struggle to make the right choice instantly.

## 💡 The Solution: NutriScan AI
NutriScan AI uses a **Hybrid Edge-Cloud Architecture**:
1.  **Edge AI**: Instant food detection using MobileNet (TF.js) directly in your browser.
2.  **Smart Engine**: Backend logic that parses nutrition against 5+ health profiles.
3.  **Actionable Decision**: Gives a clear **EAT**, **LIMIT**, or **SKIP** verdict with a reason.

---

## ✨ Key Features
- **Zero-Config Database**: Works out of the box using a local JSON-persistence layer (no MongoDB installation required for the demo).
- **Secure Auth**: Full JWT authentication with manual `bcrypt` hashing.
- **Meal History**: Track your progress over time with a personal history dashboard.
- **Smart Alternatives**: Suggests healthier foods specifically tailored to your health profile.
- **Premium UI**: Modern, glass-morphic interface designed for a first-impression "Wow".

---

## 🛠️ How to Run

### 1. Start the Backend
Go into the `backend/` folder and start the server:
```bash
cd backend
npm install
node server.js
```
*Wait for "Server running on port 5000" and "JSON Persistence active".*

### 2. Start the Frontend
In another terminal, start the Vite dev server:
```bash
npm install
npm run dev
```
*Open [http://localhost:5173](http://localhost:5173) in your browser.*

---

## 🎯 Pitch Points for Judges
1.  **Hybrid Architecture**: Blazing fast detection on the edge + reliable logic on the server.
2.  **User Personalization**: Not just generic nutrition — it's specific to your goal (e.g., "Too much sugar for your Diabetes profile").
3.  **Data Persistence**: Not a dummy UI — it saves your history and learns from your habits.
4.  **Polish**: Every transition and interaction is designed to feel like a production startup MVP.
