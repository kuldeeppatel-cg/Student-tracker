# Student Tracker (Real-time Scraper)

A premium student performance monitoring engine that scrapes YouTube, LeetCode, and LinkedIn/Twitter data automatically and updates the dashboard in real-time using Socket.io and MongoDB Change Streams.

## 🚀 Features
- **Automated Scraper**: Uses Puppeteer-Stealth to bypass blocks.
- **Real-time Engine**: Socket.io + MongoDB Change Streams for instant UI updates.
- **Cron Jobs**: Automated sync every 30 minutes.
- **Premium UI**: Dark-themed aesthetic with Framer Motion animations.
- **Status Monitoring**: Live connection indicator and error tracking.

## 🛠️ Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, Framer Motion, Socket.io-client.
- **Backend**: Node.js, Express, MongoDB, Puppeteer, Node-Cron, Socket.io.

## 📂 Project Structure
```text
Student-tracker/
├── backend/            # Express Server & Puppeteer Services
│   ├── models/         # MongoDB Schemas
│   ├── services/       # Scraper Logic
│   └── server.js       # Main Entry Point
└── frontend/           # React Application
    ├── src/components/ # Dashboard & Card Components
    └── src/App.jsx     # Main UI Wrapper
```

## ⚙️ Setup Instructions

### 1. Prerequisites
- Node.js installed
- MongoDB installed and running locally (or a remote URI)

### 2. Backend Setup
1. Open a terminal in the `backend` folder.
2. Run `npm install`.
3. Configure `.env` (optional, defaults provided).
4. Run `npm run seed` to populate initial data.
5. Run `npm start`.

### 3. Frontend Setup
1. Open another terminal in the `frontend` folder.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open `http://localhost:5173` in your browser.

## ⚠️ Important Note on Change Streams
MongoDB Change Streams require the database to be part of a **Replica Set**. If you are running a standalone MongoDB instance locally, you might need to convert it to a single-node replica set for the "Real-time" updates to trigger from DB changes.
Otherwise, the app will still work via initial data fetch and manual refreshes.