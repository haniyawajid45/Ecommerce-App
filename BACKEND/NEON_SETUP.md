# 🚀 NEON DB SETUP GUIDE FOR ECOMMERCE BACKEND

## ✅ STEP 1: Create Neon Database Account

1. Visit: https://neon.tech
2. Sign up (free tier available - 10GB storage)
3. Create a new project

## ✅ STEP 2: Get Your Connection String

1. In Neon Dashboard, go to **Project Settings** → **Connection String**
2. Copy the **PostgreSQL** connection string
3. It looks like:
   ```
   postgresql://neondb_owner:your_password_here@ep-cool-xyz.region.neon.tech/neondb?sslmode=require
   ```

## ✅ STEP 3: Add to Backend `.env`

Open: `ecommerce-app/backend/.env`

Replace the `DATABASE_URL` with your Neon connection string:

```env
DATABASE_URL="postgresql://neondb_owner:your_password_here@ep-cool-xyz.region.neon.tech/neondb?sslmode=require"
PORT=3001
```

**⚠️ IMPORTANT:** 
- Ensure `?sslmode=require` is at the **end** of the URL
- Don't share this `.env` file (add to `.gitignore`)

## ✅ STEP 4: Install Dependencies & Generate Prisma Client

From `backend/` folder:

```powershell
npm install
npx prisma generate
```

## ✅ STEP 5: Create Tables on Neon

Choose ONE option:

### Option A: Using `db push` (Recommended for development)
```powershell
npx prisma db push
```

### Option B: Using Migrations
```powershell
npx prisma migrate dev --name init
```

Both options create the `Product` and `CartItem` tables on your Neon database.

## ✅ STEP 6: Verify Connection (Optional)

Open Prisma Studio to see your database in browser:

```powershell
npx prisma studio
```

This opens at `http://localhost:5555`

## ✅ STEP 7: Start Backend Server

```powershell
npm run start:dev
```

You should see:
```
Backend listening on http://localhost:3001
```

## 🎉 YOU'RE DONE!

Your backend is now connected to your **Neon PostgreSQL database**.

---

## 📝 API Endpoints Ready to Use

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/products` | Get all products |
| GET | `/products/:id` | Get product by ID |
| POST | `/products` | Create new product |
| PUT | `/products/:id` | Update product |
| DELETE | `/products/:id` | Delete product |

---

## 🧪 Test the API

### Create Product (POST)
```bash
curl -X POST http://localhost:3001/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","description":"Test Product","price":99.99,"image":"https://example.com/img.jpg"}'
```

### Get All Products (GET)
```bash
curl http://localhost:3001/products
```

### Get One Product (GET)
```bash
curl http://localhost:3001/products/1
```

---

## ⚠️ Troubleshooting

### Connection Error
- Verify `DATABASE_URL` in `.env`
- Ensure `?sslmode=require` is included
- Check Neon project is not paused

### "Tables not found"
- Run: `npx prisma db push`

### Port 3001 already in use
- Change `PORT=3001` to `PORT=3002` in `.env`

---

## 📚 Next Steps (Frontend Integration)

When ready to connect frontend:
1. Update React API calls to: `http://localhost:3001/products`
2. Remove Redux local state
3. Fetch from backend API instead

For now, **backend is fully independent** ✅
