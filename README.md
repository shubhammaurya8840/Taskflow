# TaskFlow — Personal Task Manager

MERN Stack: MongoDB Atlas · Express · React · Node.js

---

## Project Structure

```
taskflow/
├── backend/
│   ├── config/db.js        # MongoDB connection
│   ├── models/Task.js      # Mongoose schema
│   ├── routes/tasks.js     # REST API routes
│   ├── server.js           # Express entry point
│   ├── .env                # Environment variables
│   └── package.json
│
└── frontend/
    ├── public/index.html
    ├── src/
    │   ├── components/
    │   │   ├── TaskCard.js
    │   │   ├── TaskForm.js
    │   │   └── ConfirmModal.js
    │   ├── pages/
    │   │   ├── LandingPage.js
    │   │   └── AppPage.js
    │   ├── utils/api.js
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    └── package.json
```

---

## Run Locally

```bash
# Step 1 — Backend
cd backend
npm install
npm run dev
# Runs on http://localhost:5000

# Step 2 — Frontend (new terminal)
cd frontend
npm install
npm start
# Runs on http://localhost:3000
```

---

## API Endpoints

| Method | Path                  | Description        |
|--------|-----------------------|--------------------|
| GET    | /api/tasks            | Get all tasks      |
| GET    | /api/tasks?status=active | Filter by status |
| GET    | /api/tasks?search=x   | Search tasks       |
| GET    | /api/tasks/stats      | Get counts/stats   |
| GET    | /api/tasks/:id        | Get single task    |
| POST   | /api/tasks            | Create task        |
| PUT    | /api/tasks/:id        | Update task        |
| PATCH  | /api/tasks/:id/toggle | Toggle status      |
| DELETE | /api/tasks/:id        | Delete task        |

---

## Features

- Add task with title, description, due date, priority
- View all tasks sorted by newest first
- Toggle complete / incomplete
- Edit any field
- Delete with confirmation
- Filter: All / Active / Completed
- Search by title or description
- Stats: Total, Active, Done, Overdue
- Overdue tasks highlighted
- Empty state UI
- Data persists via MongoDB Atlas

---

## Deploy — Step by Step

### Backend → Render (free)

1. Go to https://render.com → Sign up with GitHub
2. New → Web Service → Connect your GitHub repo
3. Settings:
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `node server.js`
4. Environment Variables → Add:
   - `MONGO_URI` = your Atlas connection string
   - `CLIENT_URL` = your Vercel frontend URL (add after frontend deploy)
   - `PORT` = 5000
5. Click Deploy → Copy the URL (e.g. https://taskflow-api.onrender.com)

### Frontend → Vercel (free)

1. Go to https://vercel.com → Sign up with GitHub
2. New Project → Import your repo
3. Settings:
   - Root Directory: `frontend`
   - Framework: Create React App
4. Environment Variables → Add:
   - `REACT_APP_API_URL` = your Render backend URL
5. In `frontend/src/utils/api.js`, update baseURL:
   ```js
   baseURL: process.env.REACT_APP_API_URL || "/api"
   ```
6. Deploy → Copy your Vercel URL
7. Go back to Render → Update `CLIENT_URL` to your Vercel URL

### MongoDB Atlas — Network Access

1. atlas.mongodb.com → Your Project → Network Access
2. Add IP Address → Allow Access from Anywhere (0.0.0.0/0)
3. Confirm

---

## What to Submit

1. GitHub repo link (public)
2. Vercel frontend URL
3. Render backend URL
4. This README covers everything the reviewer needs

---

## Next Steps (with more time)
- User login with JWT
- Task drag-and-drop reorder
- Email reminders for due dates
- Dark mode toggle
