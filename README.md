# Family Todo App

A simple, user-friendly full-stack mobile application to manage daily tasks, designed specifically for a non-technical audience.

## Features
- **Project Structure**: Beginner-friendly and production-structured (Frontend and Backend separation).
- **Task Management**: Create, edit, delete tasks, and group them inside Folders.
- **Expo Local Notifications**: Reminders will fire locally even when the app is closed.
- **Styling**: NativeWind (TailwindCSS) is configured for a modern, simple look.
- **Database**: MongoDB with Mongoose structure.
- **State Management**: Zustand handles global state for instantaneous UI updates.

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed locally (or via MongoDB Atlas)
- Expo CLI (`npm install -g expo-cli`)

### 1. Backend Setup
1. Open a terminal and navigate to the `backend` directory.
   ```bash
   cd backend
   ```
2. Install dependencies.
   ```bash
   npm install
   ```
3. Ensure you have a `.env` file with your MongoDB connection string.
   *(We've included one defaulting to `mongodb://localhost:27017/family_todo` for easy local testing).*
4. Start the server.
   ```bash
   npm run dev
   ```
   *The API will run on http://localhost:5000*

### 2. Frontend Setup
1. Open a terminal and navigate to the `frontend` directory.
   ```bash
   cd frontend
   ```
2. Install dependencies.
   ```bash
   npm install
   ```
3. Check `src/services/api.ts`.
   *(By default, it uses `http://localhost:5000` for iOS and `http://10.0.2.2:5000` for Android emulators. If running on a physical device, update it to your local machine's IP).*
4. Start the Expo app.
   ```bash
   npx expo start
   ```

*You can open it on your iOS/Android device by scanning the generated QR code via Expo Go, or run it on a simulator.*

Happy organizing!
