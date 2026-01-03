# 🚨 Quick Fix: MongoDB Connection Timeout

## The Problem
You're getting: `Operation users.findOne() buffering timed out after 10000ms`

**This means MongoDB is NOT running!**

## ⚡ Quick Solution (Choose One)

### Option 1: Start MongoDB with Homebrew (macOS - Easiest)

```bash
brew services start mongodb-community
```

Then wait 5 seconds and try your server again:
```bash
cd server
npm start
```

### Option 2: Start MongoDB Manually

**Step 1: Create data directory**
```bash
mkdir -p ~/data/db
```

**Step 2: Start MongoDB**
```bash
mongod --dbpath ~/data/db
```

**Keep this terminal open!** MongoDB is now running.

**Step 3: Open a NEW terminal** and start your server:
```bash
cd server
npm start
```

### Option 3: If MongoDB is Not Installed

**Install MongoDB first:**

```bash
# macOS
brew tap mongodb/brew
brew install mongodb-community

# Then start it
brew services start mongodb-community
```

## ✅ Verify MongoDB is Running

**Check if MongoDB process exists:**
```bash
ps aux | grep mongod
# Should see a mongod process
```

**Test connection:**
```bash
mongosh
# Should connect to MongoDB
# Type: exit to quit
```

## 📋 Full Steps

1. **Start MongoDB** (use one of the options above)
2. **Verify it's running** (check with `ps aux | grep mongod`)
3. **Start your backend:**
   ```bash
   cd server
   npm start
   ```
   Should see: `✅ MongoDB Connected` (not timeout error)

4. **Create users:**
   ```bash
   cd server
   node create_test_users.js
   ```

5. **Start frontend:**
   ```bash
   cd client
   npm run dev
   ```

## 🆘 Still Not Working?

**Check your `.env` file exists in `server/` directory:**

Create `server/.env`:
```env
MONGO_URI=mongodb://localhost:27017/birth_registration
JWT_SECRET=your-secret-key-here
PORT=5001
```

**Or check if MongoDB is on a different port:**
```bash
lsof -i :27017
# Should show mongod process
```

**See full guide:** `MONGODB_SETUP.md`


## The Problem
You're getting: `Operation users.findOne() buffering timed out after 10000ms`

**This means MongoDB is NOT running!**

## ⚡ Quick Solution (Choose One)

### Option 1: Start MongoDB with Homebrew (macOS - Easiest)

```bash
brew services start mongodb-community
```

Then wait 5 seconds and try your server again:
```bash
cd server
npm start
```

### Option 2: Start MongoDB Manually

**Step 1: Create data directory**
```bash
mkdir -p ~/data/db
```

**Step 2: Start MongoDB**
```bash
mongod --dbpath ~/data/db
```

**Keep this terminal open!** MongoDB is now running.

**Step 3: Open a NEW terminal** and start your server:
```bash
cd server
npm start
```

### Option 3: If MongoDB is Not Installed

**Install MongoDB first:**

```bash
# macOS
brew tap mongodb/brew
brew install mongodb-community

# Then start it
brew services start mongodb-community
```

## ✅ Verify MongoDB is Running

**Check if MongoDB process exists:**
```bash
ps aux | grep mongod
# Should see a mongod process
```

**Test connection:**
```bash
mongosh
# Should connect to MongoDB
# Type: exit to quit
```

## 📋 Full Steps

1. **Start MongoDB** (use one of the options above)
2. **Verify it's running** (check with `ps aux | grep mongod`)
3. **Start your backend:**
   ```bash
   cd server
   npm start
   ```
   Should see: `✅ MongoDB Connected` (not timeout error)

4. **Create users:**
   ```bash
   cd server
   node create_test_users.js
   ```

5. **Start frontend:**
   ```bash
   cd client
   npm run dev
   ```

## 🆘 Still Not Working?

**Check your `.env` file exists in `server/` directory:**

Create `server/.env`:
```env
MONGO_URI=mongodb://localhost:27017/birth_registration
JWT_SECRET=your-secret-key-here
PORT=5001
```

**Or check if MongoDB is on a different port:**
```bash
lsof -i :27017
# Should show mongod process
```

**See full guide:** `MONGODB_SETUP.md`



