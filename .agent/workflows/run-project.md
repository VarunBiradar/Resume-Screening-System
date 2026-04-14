---
description: Steps to run the Resume Screening System (Backend and Frontend)
---

### Step 1: Start the Backend
1. Open a terminal.
2. Navigate to the backend directory.
// turbo
3. Run the following command:
```bash
cd backend && mvn spring-boot:run
```
Wait for the message: `Started ResumeScreeningApplication`.

### Step 2: Start the Frontend
1. Open a second terminal window.
2. Navigate to the frontend directory.
// turbo
3. Install dependencies and start the app:
```bash
cd frontend && npm install && npm start
```
The app will open at `http://localhost:3000`.

### Troubleshooting
- **Port Conflict**: If port 8080 is in use, change `server.port` in `backend/src/main/resources/application.properties`.
- **Node Version**: Ensure you are using Node.js 16 or higher.
