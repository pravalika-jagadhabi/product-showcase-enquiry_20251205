Tech decisions and trade-offs
----------------------------
- Backend: Node.js + Express chosen for quick prototyping and wide familiarity. SQLite used to avoid DB server setup and to keep the app portable.
- Frontend: React (create-react-app style) for component-driven UI. Chose axios for simplicity.
- Server-side pagination implemented with SQL LIMIT/OFFSET. This is good for small datasets; for very large datasets, cursor-based pagination would scale better.
- Validation: Basic server-side checks and client-side form validation; more rigorous validation (rate limiting, sanitization) would be added in production.
- Tests: Minimal due to time; recommend adding Jest + supertest for backend and React Testing Library for frontend.

Testing notes
-------------
- Seed script creates 8 products.
- Basic manual testing steps:
  - Start backend and frontend.
  - Browse product list, use search/filter, click a product.
  - Submit an enquiry and verify `GET /api/enquiries` returns it (requires ADMIN_TOKEN).
