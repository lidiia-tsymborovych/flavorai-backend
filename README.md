## FlavorAI Backend

Personal Recipe Discovery Platform – Backend API

Backend for FlavorAI, a web app that lets users register, log in, and manage their own recipes.

## 🚀 Tech Stack

Backend: Nest.js (TypeScript)

Database: PostgreSQL + Prisma ORM

Authentication: JWT

Password Security: bcrypt

## ⚡ Features

User registration & login (JWT token)

CRUD operations for user’s recipes

View only own recipes

Recipe fields: title, description?, ingredients, instructions, rating?

## 🛠 Project Structure
src/
├─ auth/       # Register, login, JWT AuthGuard
├─ recipes/    # Recipes CRUD
├─ prisma/     # PrismaService & schema
├─ app.module.ts
├─ main.ts

## ⚡ Getting Started

1. Install dependencies:
`npm install`


2. Configure .env:
```
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/flavorai"
JWT_SECRET="your-secret-key"
```


3. Apply Prisma schema
```
npx prisma migrate dev --name init
npx prisma generate
```

4. Start server

`npm run start:dev`


Server runs at http://localhost:3000

## 🔑 Endpoints
Auth

POST /auth/register

POST /auth/login

Request

{
  "email": "test@example.com",
  "password": "password123",
  "name": "Optional Name"
}


Response

{
  "access_token": "jwt_token_here",
  "user": { "id": 1, "email": "test@example.com", "name": "Optional Name" }
}

Recipes (JWT protected)

GET /recipes – get user’s recipes

POST /recipes – create recipe

PUT /recipes/:id – update recipe

DELETE /recipes/:id – delete recipe

Header

Authorization: Bearer <access_token>

## 💡 Notes

Passwords are hashed with bcrypt

Recipes are linked to their creator (userId)

JWT AuthGuard protects all recipe routes