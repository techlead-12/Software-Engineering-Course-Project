cl# Smart Lab Equipment Handling and Damage Reporting System

This project consists of a Node.js Express backend and a React/Vite frontend.

## Prerequisites

- Node.js (v18 or higher recommended)
- npm (Node Package Manager)

## Steps to Run the Project locally

You need to start both the backend and frontend servers simultaneously. Please open two separate terminal windows.

### 1. Starting the Backend Server

Open your first terminal window, navigate to the root folder (`SECp`), and run the following commands:

```bash
# 1. Navigate to the backend directory
cd backend

# 2. Install required dependencies (only needed the first time)
npm install

# 3. Start the backend development server
npm run dev
```

**Success Message:** You should see messages indicating the server is running on port 5000 and the MongoDB in-memory database is connected and seeded.

*Note: The backend uses an in-memory MongoDB database for demonstration purposes. This means you do not need to have MongoDB installed on your system. The demo data is automatically seeded upon starting.*

### 2. Starting the Frontend Application

Open a **second** terminal window, navigate to the root folder (`SECp`), and run the following commands:

```bash
# 1. Navigate to the frontend directory
cd frontend

# 2. Install required dependencies (only needed the first time)
npm install

# 3. Start the frontend development server
npm run dev
```

**Success Message:** You should see a message indicating Vite is ready and the local URL (usually `http://localhost:5173/`).

### 3. Open the Application

Once both servers are running, open your web browser and navigate to the frontend URL:
[http://localhost:5173/](http://localhost:5173/)

## Troubleshooting

- **Port in Use:** If you receive an error indicating a port (5000 or 5173) is already in use, check if you already have the server running in another terminal window and stop it using `Ctrl + C`.
- **Missing Dependencies:** Ensure `npm install` finishes successfully in both folders before trying to start the servers.
