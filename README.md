# THREADLINE — Full-stack clothing store starter

Stack: React + Vite, ASP.NET Core 8 Web API, Entity Framework Core, MySQL.

## Requirements
- .NET 8 SDK
- Node.js LTS
- MySQL Server
- Visual Studio 2022 (ASP.NET workload) or VS Code

## 1. Create the database
In MySQL Workbench run:
```sql
CREATE DATABASE threadline_store;
```

## 2. Configure and run the API
Edit `backend/Threadline.Api/appsettings.json` and replace `your_password` with your local MySQL password. Then:
```bash
cd backend/Threadline.Api
dotnet restore
dotnet run
```
API: http://localhost:5080 — Swagger: http://localhost:5080/swagger
The app creates the Products table and inserts demo products on first run.

## 3. Run React
In another terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL, normally http://localhost:5173.

## Visual Studio
Open `backend/Threadline.Api/Threadline.Api.csproj` in Visual Studio and run it. Run React separately from the frontend terminal.

## API routes
- `GET /api/products`
- `GET /api/products?category=Hoodies`
- `GET /api/products?search=oversized`
- `GET /api/products/1`

## Current milestone
Product catalogue, category filters, search, product quick view, add/remove/update cart, cart persistence in localStorage. Checkout is intentionally a placeholder; no real payment is processed.

## Troubleshooting
- MySQL connection error: ensure MySQL Server is running and credentials/port are correct.
- Frontend cannot load products: start the API first and confirm it is listening on port 5080.
- If you change the API port, also update `frontend/.env`.
