# Product Showcase & Enquiry

Short summary
-------------
A simple full-stack product showcase and enquiry application. Frontend built with React (create-react-app style), backend with Node.js + Express using SQLite as a single-file DB. Users can browse products, filter/search, view details, and submit enquiries. Admin can list enquiries.

Run instructions (exact)
------------------------
Open two terminals in VS Code (Terminal → New Terminal), or use the built-in terminal split.

1. Start backend
```bash
cd backend
npm install
# create the DB and seed sample data
npm run seed
npm start
```
Backend will run on `http://localhost:3001` by default.

2. Start frontend
```bash
cd frontend
npm install
npm start
```
Frontend will run on `http://localhost:3000` and proxy API requests to `http://localhost:3001`.

Environment variables
---------------------
Create a `.env` file in `backend/` with the following (optional):
```
PORT=3001
DATABASE_FILE=./db.sqlite
ADMIN_TOKEN=changeme
```
A sample `.env.sample` is included.

DB seed / migrations
--------------------
Run `cd backend && npm run seed` to create `db.sqlite` and insert sample data. Alternatively, run `sqlite3 db.sqlite < ../schema.sql` and then `sqlite3 db.sqlite < ../seed.sql`.

Folder structure
----------------
- `frontend/` - React app (pages, components, screenshots)
- `backend/` - Express server, seed script, .env sample
- `schema.sql` - SQL schema for products & enquiries
- `seed.sql` - SQL inserts for 8 sample products
- `commits.txt` - sample git commit history
- `writeup.md` - design decisions and testing notes
- `screenshots/` - 3 PNG screenshots used by frontend
- `product-showcase-enquiry_<YYYYMMDD>.zip` - this zip

Curl / HTTP examples
--------------------
1. List products (paginated)
```bash
curl "http://localhost:3001/api/products?page=1&limit=6&search=&category="
```
Response:
```json
{ "products": [ { "id":1, "name":"..." } ], "total": 8, "page":1, "limit":6 }
```

2. Product details
```bash
curl http://localhost:3001/api/products/1
```
Response:
```json
{ "id":1, "name":"...", "long_desc":"...", "image_url":"/images/..." }
```

3. Create enquiry
```bash
curl -X POST http://localhost:3001/api/enquiries \
  -H "Content-Type: application/json" \
  -d '{"product_id":1,"name":"Alice","email":"a@x.com","phone":"123","message":"Interested"}'
```
Success: `201 Created` with saved record:
```json
{ "id": 1, "product_id": 1, "name":"Alice", "email":"a@x.com", "phone":"123", "message":"Interested", "created_at":"2025-12-05T..." }
```

4. List enquiries (admin)
```bash
curl -H "Authorization: Bearer changeme" http://localhost:3001/api/enquiries
```

Things I'd improve with more time
---------------------------------
- Add authentication and role-based UI for admin.
- Add image upload and CDN/local storage management.
- Improve UI styling, add e2e tests and CI pipeline.
- Add server-side caching and better error monitoring.

