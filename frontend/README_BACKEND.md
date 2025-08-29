# Backend (Express + MongoDB)

Commands:

- Install: npm install
- Dev: npm run dev (uses nodemon)

Environment config is in `config.env`.

Important endpoints:
- POST /api/auth/register { email, password }
- POST /api/auth/login { email, password }
- GET /api/users (admin only, requires Bearer token)
- DELETE /api/users/:userId (admin only)
