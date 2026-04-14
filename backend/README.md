# NutriScan AI Backend

A robust, simple, and clean backend designed for hackathons. Built with Node.js, Express, and MongoDB.

## Features
- **Authentication**: JWT-based secure user registration and login.
- **Analysis Engine**: Calculates health scores, provides alternatives, and gives an "EAT/LIMIT/SKIP" verdict based on a selected health profile.
- **Private History**: Authenticated users can save, retrieve, and delete their own analysis records.

## Setup

1. Make sure you have MongoDB running locally, or modify `MONGODB_URI` in the `.env` file to point to your Atlas instance.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server (development mode):
   ```bash
   npm run dev
   # OR just run: node server.js
   ```

## Key API Endpoints

### Auth
- `POST /api/auth/register` - Expects `{ name, email, password }`
- `POST /api/auth/login` - Expects `{ email, password }`
- `GET /api/auth/me` - Requires Bearer token header.

### Analysis (Public Access)
- `POST /api/analyze`
  - Body: `{ "foodName": "Pizza", "healthProfile": "diabetes" }`
  - Returns: Comprehensive JSON with scoring, warnings, and alternatives.

### History (Protected)
- `GET /api/history` - Fetch current user's saved records.
- `POST /api/history` - Save a new record. Expects the full output of the `analyze` endpoint.
- `DELETE /api/history/:id` - Delete a specific record.

## Folder Structure
- `src/controllers/` - Thin handlers focusing on Req/Res flow.
- `src/models/` - Mongoose schemas (`User.js`, `History.js`).
- `src/routes/` - Express routing layer.
- `src/services/` - The heavy core logic, isolated for testing (`healthEngine.js`).
- `src/data/` - Static JSON mappings used for the hackathon MVP.
