# MongoDB Setup Guide - Fix Connection Timeout

## 🚨 Error: `buffering timed out after 10000ms`

This means MongoDB is **not running** or **not accessible**.

## Quick Fix

### Step 1: Check if MongoDB is Installed

```bash
# Check if MongoDB is installed
mongod --version
# OR
mongosh --version
```

If you get "command not found", MongoDB is not installed.

### Step 2: Install MongoDB (if needed)

**macOS (Homebrew):**
```bash
brew tap mongodb/brew
brew install mongodb-community
```

**macOS (without Homebrew):**
- Download from: https://www.mongodb.com/try/download/community
- Or use: `brew install mongodb/brew/mongodb-community`

### Step 3: Start MongoDB

**Option A: Using Homebrew Service (Recommended - macOS)**
```bash
brew services start mongodb-community
```

**Option B: Start Manually (All Platforms)**
```bash
# Create data directory if it doesn't exist
mkdir -p ~/data/db

# Start MongoDB
mongod --dbpath ~/data/db
```

Keep this terminal open! MongoDB will run in the foreground.

**Option C: Start as Background Process (macOS/Linux)**
```bash
mongod --dbpath ~/data/db --fork --logpath ~/mongodb.log
```

### Step 4: Verify MongoDB is Running

**Check if process is running:**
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

**Or test from browser:**
```bash
# MongoDB usually runs on port 27017
curl http://localhost:27017
# Should return: "It looks like you are trying to access MongoDB over HTTP..."
```

### Step 5: Verify Your Connection String

Check your `server/.env` file (or create it):

```env
MONGO_URI=mongodb://localhost:27017/birth_registration
JWT_SECRET=your-secret-key-here
PORT=5001
```

**Common connection strings:**
- `mongodb://localhost:27017/birth_registration` (default)
- `mongodb://127.0.0.1:27017/birth_registration` (alternative)
- `mongodb://localhost:27017/birth_registration?retryWrites=true&w=majority` (with options)

### Step 6: Try Again

Once MongoDB is running:

```bash
cd server
npm start
# Should see: "MongoDB Connected" (not timeout error)
```

## Troubleshooting

### Issue: "Permission denied" when starting MongoDB

**Solution:**
```bash
# macOS: Fix permissions
sudo chown -R $(whoami) ~/data/db

# Or use a different directory
mkdir -p /tmp/mongodb
mongod --dbpath /tmp/mongodb
```

### Issue: Port 27017 already in use

**Check what's using the port:**
```bash
lsof -i :27017
```

**Kill the process:**
```bash
# Find the PID from lsof output, then:
kill -9 PID
```

### Issue: MongoDB starts but connection still times out

**Check:**
1. MongoDB is actually listening on port 27017:
   ```bash
   lsof -i :27017
   # Should show mongod process
   ```

2. Connection string in `.env` is correct:
   ```bash
   cat server/.env
   # Should show: MONGO_URI=mongodb://localhost:27017/birth_registration
   ```

3. Try connecting directly:
   ```bash
   mongosh mongodb://localhost:27017/birth_registration
   ```

### Issue: "command not found: mongod" or "command not found: mongosh"

**MongoDB is not installed or not in PATH:**

1. Install MongoDB (see Step 2 above)
2. Or add MongoDB to PATH:
   ```bash
   # Find where MongoDB is installed
   which mongod
   
   # Add to PATH (usually already done by installer)
   export PATH="/usr/local/bin:$PATH"
   ```

## Alternative: Use MongoDB Atlas (Cloud)

If local MongoDB keeps causing issues, you can use MongoDB Atlas (free cloud version):

1. Sign up at: https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string (looks like: `mongodb+srv://user:pass@cluster.mongodb.net/...`)
4. Update `.env`:
   ```env
   MONGO_URI=mongodb+srv://your-connection-string-here
   ```

## Quick Commands Reference

```bash
# Start MongoDB (Homebrew - macOS)
brew services start mongodb-community

# Stop MongoDB (Homebrew - macOS)
brew services stop mongodb-community

# Check MongoDB status (Homebrew - macOS)
brew services list | grep mongodb

# Start MongoDB manually
mongod --dbpath ~/data/db

# Connect to MongoDB
mongosh

# Check if MongoDB is running
ps aux | grep mongod

# Check MongoDB port
lsof -i :27017
```

## Verify Everything Works

Run this checklist:

```bash
# 1. Check MongoDB is running
ps aux | grep mongod
# ✅ Should see mongod process

# 2. Test connection
mongosh --eval "db.version()"
# ✅ Should show MongoDB version

# 3. Start backend server
cd server
npm start
# ✅ Should see "MongoDB Connected" (not timeout)
```

## Still Not Working?

1. **Check MongoDB logs:**
   - If started manually, check the terminal output
   - If started as service, check: `/usr/local/var/log/mongodb/mongo.log` (macOS Homebrew)

2. **Try restarting MongoDB:**
   ```bash
   # Stop
   brew services stop mongodb-community  # or kill mongod process
   
   # Start
   brew services start mongodb-community
   ```

3. **Check system resources:**
   - MongoDB needs available RAM
   - Check: `top` or Activity Monitor

4. **Try different connection string:**
   ```env
   # Try with explicit IP
   MONGO_URI=mongodb://127.0.0.1:27017/birth_registration
   ```


## 🚨 Error: `buffering timed out after 10000ms`

This means MongoDB is **not running** or **not accessible**.

## Quick Fix

### Step 1: Check if MongoDB is Installed

```bash
# Check if MongoDB is installed
mongod --version
# OR
mongosh --version
```

If you get "command not found", MongoDB is not installed.

### Step 2: Install MongoDB (if needed)

**macOS (Homebrew):**
```bash
brew tap mongodb/brew
brew install mongodb-community
```

**macOS (without Homebrew):**
- Download from: https://www.mongodb.com/try/download/community
- Or use: `brew install mongodb/brew/mongodb-community`

### Step 3: Start MongoDB

**Option A: Using Homebrew Service (Recommended - macOS)**
```bash
brew services start mongodb-community
```

**Option B: Start Manually (All Platforms)**
```bash
# Create data directory if it doesn't exist
mkdir -p ~/data/db

# Start MongoDB
mongod --dbpath ~/data/db
```

Keep this terminal open! MongoDB will run in the foreground.

**Option C: Start as Background Process (macOS/Linux)**
```bash
mongod --dbpath ~/data/db --fork --logpath ~/mongodb.log
```

### Step 4: Verify MongoDB is Running

**Check if process is running:**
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

**Or test from browser:**
```bash
# MongoDB usually runs on port 27017
curl http://localhost:27017
# Should return: "It looks like you are trying to access MongoDB over HTTP..."
```

### Step 5: Verify Your Connection String

Check your `server/.env` file (or create it):

```env
MONGO_URI=mongodb://localhost:27017/birth_registration
JWT_SECRET=your-secret-key-here
PORT=5001
```

**Common connection strings:**
- `mongodb://localhost:27017/birth_registration` (default)
- `mongodb://127.0.0.1:27017/birth_registration` (alternative)
- `mongodb://localhost:27017/birth_registration?retryWrites=true&w=majority` (with options)

### Step 6: Try Again

Once MongoDB is running:

```bash
cd server
npm start
# Should see: "MongoDB Connected" (not timeout error)
```

## Troubleshooting

### Issue: "Permission denied" when starting MongoDB

**Solution:**
```bash
# macOS: Fix permissions
sudo chown -R $(whoami) ~/data/db

# Or use a different directory
mkdir -p /tmp/mongodb
mongod --dbpath /tmp/mongodb
```

### Issue: Port 27017 already in use

**Check what's using the port:**
```bash
lsof -i :27017
```

**Kill the process:**
```bash
# Find the PID from lsof output, then:
kill -9 PID
```

### Issue: MongoDB starts but connection still times out

**Check:**
1. MongoDB is actually listening on port 27017:
   ```bash
   lsof -i :27017
   # Should show mongod process
   ```

2. Connection string in `.env` is correct:
   ```bash
   cat server/.env
   # Should show: MONGO_URI=mongodb://localhost:27017/birth_registration
   ```

3. Try connecting directly:
   ```bash
   mongosh mongodb://localhost:27017/birth_registration
   ```

### Issue: "command not found: mongod" or "command not found: mongosh"

**MongoDB is not installed or not in PATH:**

1. Install MongoDB (see Step 2 above)
2. Or add MongoDB to PATH:
   ```bash
   # Find where MongoDB is installed
   which mongod
   
   # Add to PATH (usually already done by installer)
   export PATH="/usr/local/bin:$PATH"
   ```

## Alternative: Use MongoDB Atlas (Cloud)

If local MongoDB keeps causing issues, you can use MongoDB Atlas (free cloud version):

1. Sign up at: https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string (looks like: `mongodb+srv://user:pass@cluster.mongodb.net/...`)
4. Update `.env`:
   ```env
   MONGO_URI=mongodb+srv://your-connection-string-here
   ```

## Quick Commands Reference

```bash
# Start MongoDB (Homebrew - macOS)
brew services start mongodb-community

# Stop MongoDB (Homebrew - macOS)
brew services stop mongodb-community

# Check MongoDB status (Homebrew - macOS)
brew services list | grep mongodb

# Start MongoDB manually
mongod --dbpath ~/data/db

# Connect to MongoDB
mongosh

# Check if MongoDB is running
ps aux | grep mongod

# Check MongoDB port
lsof -i :27017
```

## Verify Everything Works

Run this checklist:

```bash
# 1. Check MongoDB is running
ps aux | grep mongod
# ✅ Should see mongod process

# 2. Test connection
mongosh --eval "db.version()"
# ✅ Should show MongoDB version

# 3. Start backend server
cd server
npm start
# ✅ Should see "MongoDB Connected" (not timeout)
```

## Still Not Working?

1. **Check MongoDB logs:**
   - If started manually, check the terminal output
   - If started as service, check: `/usr/local/var/log/mongodb/mongo.log` (macOS Homebrew)

2. **Try restarting MongoDB:**
   ```bash
   # Stop
   brew services stop mongodb-community  # or kill mongod process
   
   # Start
   brew services start mongodb-community
   ```

3. **Check system resources:**
   - MongoDB needs available RAM
   - Check: `top` or Activity Monitor

4. **Try different connection string:**
   ```env
   # Try with explicit IP
   MONGO_URI=mongodb://127.0.0.1:27017/birth_registration
   ```



