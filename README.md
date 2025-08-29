# UserManager (Full-stack)

This project contains a Node/Express backend and a Vite + React frontend for a simple user management system with JWT authentication and admin-protected user operations.

Project structure

- backend/ - Express server, MongoDB models, routes, middleware
  - server.js
  - config.env
  - models/user.model.js
  - routes/auth.routes.js
  - routes/user.routes.js
  - middleware/
    - auth.middleware.js
    - error.middleware.js

- frontend/ - Vite + React app
  - src/
    - context/AuthContext.jsx
    - services/api.js
    - pages/Login.jsx
    - pages/Register.jsx
    - pages/Dashboard.jsx
    - components/ProtectedRoute.jsx
    - components/UserList.jsx

Required dependencies

Backend:
- node >= 14
- express
- mongoose
- jsonwebtoken
- bcryptjs
- cors
- express-validator
- dotenv
- nodemon (dev)

Frontend:
- node >= 14
- react 18+
- vite
- axios
- react-router-dom

How to run

1) Backend

Open a terminal in `backend` and run:

```powershell
npm install
npm run dev
```

Ensure MongoDB is running locally or update `MONGODB_URI` in `backend/config.env`.

2) Frontend

Open a terminal in `frontend` and run:

```powershell
npm install
npm run dev
```

The frontend reads `VITE_API_URL` from `frontend/.env` (defaults to http://localhost:5000/api).

Testing the functionality

- Register a user via the frontend Register page.
- Login with the user. Regular users see a message that they are not admin.
- To test admin features, create an admin user directly in the database (set `isAdmin: true`) or modify the first user in MongoDB.
- As an admin, visit Dashboard to list and delete users.

Notes and next steps

- In production change JWT secret and use HTTPS.
- Add refresh tokens, password reset, and better UI.

