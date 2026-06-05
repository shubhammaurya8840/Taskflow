# TaskFlow – MERN Stack Task Management Application

A full-stack task management application built using the MERN stack (MongoDB, Express.js, React.js, and Node.js). The application enables users to create, manage, organize, and track daily tasks through a clean and responsive user interface.

---

## Live Demo

**Frontend:** https://taskflowma.netlify.app

**Backend API:** https://taskflow-backend-q539.onrender.com

**GitHub Repository:** https://github.com/shubhammaurya8840/Taskflow

---

## Tech Stack

### Frontend

* React.js
* Axios
* CSS3

### Backend

* Node.js
* Express.js

### Database

* MongoDB Atlas
* Mongoose

### Deployment

* Netlify
* Render

---

## Project Structure

```text
taskflow/
├── backend/
│   ├── config/db.js
│   ├── models/Task.js
│   ├── routes/tasks.js
│   ├── server.js
│   └── package.json
│
└── frontend/
    ├── public/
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

## Features

* Create, update and delete tasks
* Mark tasks as completed or pending
* Search tasks by title and description
* Filter tasks by status
* Dashboard statistics
* Overdue task highlighting
* Responsive design for desktop and mobile devices
* Confirmation modal before deletion
* Persistent data storage using MongoDB Atlas
* RESTful API architecture

---

## API Endpoints

| Method | Endpoint                 | Description         |
| ------ | ------------------------ | ------------------- |
| GET    | /api/tasks               | Get all tasks       |
| GET    | /api/tasks?status=active | Filter tasks        |
| GET    | /api/tasks?search=text   | Search tasks        |
| GET    | /api/tasks/stats         | Get task statistics |
| GET    | /api/tasks/:id           | Get task by ID      |
| POST   | /api/tasks               | Create a task       |
| PUT    | /api/tasks/:id           | Update a task       |
| PATCH  | /api/tasks/:id/toggle    | Toggle task status  |
| DELETE | /api/tasks/:id           | Delete a task       |

---

## Installation & Setup

### Clone Repository

```bash
git clone https://github.com/shubhammaurya8840/Taskflow.git
cd Taskflow
```

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

### Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm start
```

Frontend runs on:

```text
http://localhost:3000
```

---

## Environment Variables

### Backend (.env)

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
CLIENT_URL=http://localhost:3000
```

### Frontend (.env)

```env
REACT_APP_API_URL=http://localhost:5000/api
```

---

## Deployment

### Backend – Render

1. Create a Web Service on Render.
2. Connect GitHub repository.
3. Configure:

```text
Root Directory: backend
Build Command: npm install
Start Command: node server.js
```

Environment Variables:

```env
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
CLIENT_URL=YOUR_NETLIFY_URL
NODE_ENV=production
```

---

### Frontend – Netlify

Build Settings:

```text
Base Directory: frontend
Build Command: npm run build
Publish Directory: build
```

Environment Variables:

```env
REACT_APP_API_URL=https://taskflow-backend-q539.onrender.com/api
```

---

## Database Configuration

MongoDB Atlas:

1. Create a cluster.
2. Create a database user.
3. Add IP Access:

```text
0.0.0.0/0
```

4. Copy connection string and update `MONGO_URI`.

---

## Future Enhancements

* JWT Authentication
* User-specific task management
* Dark Mode
* Drag & Drop task reordering
* Email reminders
* Task categories and labels
* Activity logs and analytics

---

## Author

**Shubham Maurya**

B.Tech Computer Science Engineering

GitHub: https://github.com/shubhammaurya8840

---

## License

This project is licensed under the MIT License.
