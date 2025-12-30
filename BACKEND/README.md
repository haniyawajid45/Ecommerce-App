# Ecommerce Backend (NestJS + Prisma + Neon PostgreSQL)

This backend is a standalone NestJS application using Prisma to connect to **Neon PostgreSQL** (free tier available).

## Prerequisites

- Node.js 16+
- Neon account (free at https://neon.tech)

## Step-by-Step Setup

### Step 1: Create a Neon Database

1. Go to https://neon.tech
2. Sign up (free tier available)
3. Create a new project
4. Copy your connection string (looks like: `postgresql://username:password@ep-xxxx.region.neon.tech/dbname?sslmode=require`)

### Step 2: Configure `.env` File

Inside `backend/.env`, paste your Neon connection string:

```env
DATABASE_URL="postgresql://neondb_owner:your_password@ep-your-project.region.neon.tech/neondb?sslmode=require"
PORT=3001
```

**Important:** Ensure `?sslmode=require` is at the end of your connection string.

### Step 3: Install Dependencies

From the `backend/` folder:

```powershell
npm install
```

### Step 4: Generate Prisma Client

```powershell
npx prisma generate
```

### Step 5: Push Schema to Neon Database

This creates all tables on your online Neon database:

```powershell
npx prisma db push
```

Or if you prefer migrations:

```powershell
npx prisma migrate dev --name init
```

### Step 6: Verify Connection (Optional)

Open Prisma Studio to see your database in the browser:

```powershell
npx prisma studio
```

### Step 7: Start the Backend Server

```powershell
npm run start:dev
```

The server listens on `http://localhost:3001` by default.

## API Endpoints

- `GET /products` - list all products
- `GET /products/:id` - get product by id
- `POST /products` - create product
- `PUT /products/:id` - update product
- `DELETE /products/:id` - delete product

## Request Examples

### Create Product
```json
POST /products
{
  "name": "Product Name",
  "description": "Product Description",
  "price": 99.99,
  "image": "https://example.com/image.jpg"
}
```

### Update Product
```json
PUT /products/1
{
  "name": "Updated Name",
  "price": 49.99
}
```

## Database Schema

The backend uses these main models:

- **Product** - name, description, price, image, id, createdAt
- **CartItem** - productId, quantity, id, createdAt

## Notes

- This backend is **intentionally independent** from the frontend
- All data is persisted on **Neon PostgreSQL** (free tier: 10GB storage)
- Prisma automatically handles migrations and schema updates
- CORS is enabled for frontend integration later

## Troubleshooting

**Connection Error?**
- Verify `DATABASE_URL` in `.env` is correct
- Check that `?sslmode=require` is included
- Ensure Neon project is active (not paused)

**Tables not created?**
- Run `npx prisma db push` to sync schema with database

**Port already in use?**
- Change `PORT` in `.env` to a different number (e.g., 3002)
