# Deployment Guide - Persistent Backend API

This guide will help you deploy your backend API so it runs persistently without needing to manually start it with `npm run dev`.

## Table of Contents

1. [Quick Overview](#quick-overview)
2. [Option 1: Deploy to Render (Recommended - Free Tier Available)](#option-1-deploy-to-render-recommended---free-tier-available)
3. [Option 2: Deploy to Railway](#option-2-deploy-to-railway)
4. [Option 3: Deploy to Heroku](#option-3-deploy-to-heroku)
5. [Option 4: Use PM2 Locally (Requires Always-On Machine)](#option-4-use-pm2-locally-requires-always-on-machine)
6. [Frontend Configuration](#frontend-configuration)
7. [Troubleshooting](#troubleshooting)

---

## Quick Overview

Your project is already configured for deployment! The backend can be deployed to various cloud platforms, and the frontend has been updated to work with both local and deployed backends.

**Key Files:**
- `server/Procfile` - For Heroku deployment
- `server/render.yaml` - For Render deployment
- `server/ecosystem.config.js` - For PM2 process management
- `client/src/config/api.js` - API configuration for frontend

---

## Option 1: Deploy to Render (Recommended - Free Tier Available)

Render offers a free tier that's perfect for getting started.

### Step 1: Create a Render Account

1. Go to [render.com](https://render.com)
2. Sign up for a free account (GitHub login recommended)

### Step 2: Create a New Web Service

1. Click "New +" → "Web Service"
2. Connect your GitHub repository (or use manual deploy)
3. Configure the service:
   - **Name:** `birth-registration-api` (or your preferred name)
   - **Environment:** `Node`
   - **Build Command:** `cd server && npm install`
   - **Start Command:** `cd server && npm start`
   - **Plan:** Free (or paid for better performance)

### Step 3: Set Environment Variables

In the Render dashboard, go to "Environment" and add:

```
MONGO_URI=your-mongodb-atlas-connection-string
JWT_SECRET=your-secret-key-here
NODE_ENV=production
PORT=10000
```

**Important:** 
- Get your `MONGO_URI` from MongoDB Atlas (should already be configured)
- Use a strong random string for `JWT_SECRET` (you can generate one with: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`)

### Step 4: Deploy

1. Click "Create Web Service"
2. Render will automatically build and deploy your API
3. Wait for deployment to complete (usually 2-5 minutes)
4. Your API will be available at: `https://your-service-name.onrender.com`

### Step 5: Update Frontend

Create a `.env` file in the `client` directory:

```bash
VITE_API_URL=https://your-service-name.onrender.com/api
```

Then rebuild your frontend:
```bash
cd client
npm run build
```

**Note:** The frontend will automatically use this URL in production builds.

---

## Option 2: Deploy to Railway

Railway is another excellent platform with a generous free tier.

### Step 1: Create a Railway Account

1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub

### Step 2: Create a New Project

1. Click "New Project"
2. Select "Deploy from GitHub repo"
3. Choose your repository

### Step 3: Configure the Service

1. Railway will auto-detect it's a Node.js project
2. Set the root directory to `server`
3. Railway will automatically detect `npm start`

### Step 4: Set Environment Variables

In the Railway dashboard:
- Go to "Variables"
- Add:
  ```
  MONGO_URI=your-mongodb-atlas-connection-string
  JWT_SECRET=your-secret-key
  NODE_ENV=production
  ```

### Step 5: Deploy

1. Railway will automatically deploy
2. Get your API URL from the "Settings" → "Domains" section
3. Update your frontend `.env` file with the Railway URL

---

## Option 3: Deploy to Heroku

Heroku requires a credit card for verification (even on free tier), but offers reliable hosting.

### Step 1: Install Heroku CLI

```bash
# macOS
brew tap heroku/brew && brew install heroku

# Or download from: https://devcenter.heroku.com/articles/heroku-cli
```

### Step 2: Login to Heroku

```bash
heroku login
```

### Step 3: Create Heroku App

```bash
cd server
heroku create your-app-name
```

### Step 4: Set Environment Variables

```bash
heroku config:set MONGO_URI=your-mongodb-atlas-connection-string
heroku config:set JWT_SECRET=your-secret-key
heroku config:set NODE_ENV=production
```

### Step 5: Deploy

```bash
git add .
git commit -m "Prepare for Heroku deployment"
git push heroku main
```

Your API will be available at: `https://your-app-name.herokuapp.com`

---

## Option 4: Use PM2 Locally (Requires Always-On Machine)

If you have a machine that's always on (like a home server or VPS), you can use PM2 to keep the backend running.

### Step 1: Install PM2 Globally

```bash
npm install -g pm2
```

### Step 2: Start the Backend with PM2

```bash
cd server
npm run pm2:start
```

This will:
- Start the backend in the background
- Automatically restart if it crashes
- Keep running even after you close the terminal

### Step 3: Useful PM2 Commands

```bash
# Check status
npm run pm2:status

# View logs
npm run pm2:logs

# Restart
npm run pm2:restart

# Stop
npm run pm2:stop

# Delete (remove from PM2)
npm run pm2:delete
```

### Step 4: Configure PM2 to Start on Boot (Optional)

```bash
pm2 startup
pm2 save
```

**Note:** This only works if your machine stays on. If you turn off your computer, the API will stop.

---

## Frontend Configuration

### For Local Development

The frontend is already configured to use the Vite proxy in development. Just run:

```bash
cd client
npm run dev
```

The proxy will automatically forward `/api` requests to `http://localhost:5001`.

### For Production (Deployed Backend)

1. Create a `.env` file in the `client` directory:

```bash
VITE_API_URL=https://your-deployed-api-url.com/api
```

2. Build the frontend:

```bash
cd client
npm run build
```

3. The built files will be in `client/dist/` - deploy these to any static hosting:
   - **Vercel** (recommended for frontend)
   - **Netlify**
   - **GitHub Pages**
   - **Render** (static site)

### Deploy Frontend to Vercel (Recommended)

1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Set root directory to `client`
4. Add environment variable:
   ```
   VITE_API_URL=https://your-backend-url.com/api
   ```
5. Deploy!

---

## Troubleshooting

### Backend Not Responding After Deployment

1. **Check Environment Variables:**
   - Ensure `MONGO_URI` is correctly set
   - Verify MongoDB Atlas allows connections from anywhere (0.0.0.0/0) or Render's IPs

2. **Check Logs:**
   - Render: Go to "Logs" in dashboard
   - Railway: Check "Deployments" → "View Logs"
   - Heroku: `heroku logs --tail`

3. **Verify MongoDB Atlas:**
   - Check Network Access allows all IPs (for testing) or specific IPs
   - Verify database user has correct permissions

### Frontend Can't Connect to Backend

1. **CORS Issues:**
   - The backend already has CORS enabled, but verify it's working
   - Check browser console for CORS errors

2. **API URL Configuration:**
   - Verify `VITE_API_URL` is set correctly
   - Ensure the URL includes `/api` at the end
   - Example: `https://api.example.com/api` (not `https://api.example.com`)

3. **Build Issues:**
   - Make sure to rebuild frontend after changing `.env` file
   - Clear browser cache if issues persist

### MongoDB Connection Issues

1. **Connection String Format:**
   ```
   mongodb+srv://username:password@cluster.mongodb.net/database-name?retryWrites=true&w=majority
   ```

2. **Network Access:**
   - In MongoDB Atlas, go to "Network Access"
   - Add IP `0.0.0.0/0` for testing (or specific IPs for production)

3. **Database User:**
   - Ensure the user has read/write permissions
   - Password should be URL-encoded if it contains special characters

---

## Recommended Setup

**Best for Learning/Testing:**
- Backend: Render (free tier)
- Frontend: Vercel (free tier)
- Database: MongoDB Atlas (free tier)

**Best for Production:**
- Backend: Railway or Render (paid tier for better performance)
- Frontend: Vercel or Netlify
- Database: MongoDB Atlas (paid tier for better performance)

---

## Next Steps

1. Choose a deployment platform
2. Deploy your backend
3. Update frontend `.env` with the backend URL
4. Deploy your frontend
5. Test the full application

Your API will now run 24/7 without needing to manually start it! 🎉

