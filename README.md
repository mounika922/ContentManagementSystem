# ContentManagentSystem Project

A full-stack Content Management System (CMS) built using **Next.js**, **Express.js**, **MongoDB Atlas**, **Redux Toolkit**, **JWT Authentication**, and **Docker**. This application provides a secure admin dashboard for managing website content and a public-facing website to display the published content.

---

## Features

### Admin Module
- Secure Admin Login using JWT Authentication
- Protected Dashboard
- Create Content
- View Content
- Update Content
- Delete Content
- Logout Functionality

### Public Website
- Display all published content
- Responsive user interface
- Dynamic content rendering

### Backend
- REST API using Express.js
- MongoDB Atlas Database
- JWT Authentication
- Mongoose ODM
- CRUD Operations

### Frontend
- Next.js App Router
- Redux Toolkit for State Management
- Axios for API Calls
- Responsive Design

### DevOps
- Docker Support
- Docker Compose Configuration

---

## Technologies Used

### Frontend
- Next.js
- React.js
- Redux Toolkit
- Axios
- Tailwind CSS

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT
- bcryptjs
- dotenv

### DevOps
- Docker
- Docker Compose

---

## Project Structure

```
cms-project
│
├── backend
│   ├── config
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── middleware
│   ├── seed
│   ├── server.js
│   └── Dockerfile
│
├── frontend
│   ├── app
│   ├── redux
│   ├── services
│   ├── public
│   └── Dockerfile
│
├── docker-compose.yml
├── README.md
└── .gitignore
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/mounika922/ContentManagementSystem.git
```

```bash
cd ContentManagementSystem
```

---

## Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder.

Example:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
JWT_SECRET=YOUR_SECRET_KEY
```

Run Backend

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd frontend
npm install
```

Run Frontend

```bash
npm run dev
```

---

## Docker Setup

Build and Run

```bash
docker compose up --build
```

Stop Containers

```bash
docker compose down
```

---

## Default Admin Credentials

```
Email:
admin@example.com

Password:
Admin@123
```

---

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | /api/auth/login | Admin Login |

### Content

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | /api/content | Get All Content |
| POST | /api/content | Create Content |
| PUT | /api/content/:id | Update Content |
| DELETE | /api/content/:id | Delete Content |

---

## Screens

- Login Page
- Dashboard
- Create Content
- Edit Content
- Delete Content
- Public Home Page

---

## Docker Containers

- Frontend
- Backend

---

## Future Improvements

- Image Upload
- Search Functionality
- Pagination
- Dashboard Analytics
- User Role Management
- Rich Text Editor
- Content Categories

---

## License

This project is developed for educational and assessment purpo
