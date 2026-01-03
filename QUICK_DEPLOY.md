# Quick Deployment Guide

## Fastest Way: Deploy to Render (Free)

### Backend Deployment (5 minutes)

1. **Go to [render.com](https://render.com)** and sign up

2. **Create New Web Service:**
   - Click "New +" → "Web Service"
   - Connect your GitHub repo
   - Settings:
     - **Name:** `birth-registration-api`
     - **Root Directory:** `server`
     - **Build Command:** `npm install`
     - **Start Command:** `npm start`
     - **Plan:** Free

3. **Add Environment Variables:**
   ```
   MONGO_URI=your-mongodb-atlas-connection-string
   JWT_SECRET=generate-a-random-secret-key
   NODE_ENV=production
   ```

4. **Deploy!** Your API will be live at `https://your-service.onrender.com`

### Frontend Configuration

1. **Create `client/.env` file:**
   ```bash
   VITE_API_URL=https://your-service.onrender.com/api
   ```

2. **Build frontend:**
   ```bash
   cd client
   npm run build
   ```

3. **Deploy frontend to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Import repo, set root to `client`
   - Add env var: `VITE_API_URL=https://your-service.onrender.com/api`
   - Deploy!

## Alternative: Use PM2 Locally

If you have a machine that stays on:

```bash
cd server
npm install -g pm2
npm run pm2:start
```

The backend will run in the background and auto-restart if it crashes.

**View logs:** `npm run pm2:logs`  
**Stop:** `npm run pm2:stop`

---

For detailed instructions, see `DEPLOYMENT_GUIDE.md`

