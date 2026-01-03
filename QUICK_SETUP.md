# Quick Setup Guide - Fix Login Issues

## 🚀 Quick Fix Steps (In Order)

### Step 1: Make Sure MongoDB is Running

**macOS:**
```bash
brew services start mongodb-community
# OR if that doesn't work:
mongod --dbpath ~/data/db
```

**Check if MongoDB is running:**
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

---

### Step 2: Create Test Users

```bash
cd server
node create_test_users.js
```

**Expected output:**
```
MongoDB Connected
✅ Admin user created successfully.
   Username: admin
   Password: admin123
✅ Hospital user created: hospital1 (City General Hospital)
✅ Hospital user created: hospital2 (Metro Health Center)
✅ Hospital user created: hospital3 (Community Medical Center)

📋 Test Users Summary:
...
✅ Setup complete! You can now login to the system.
```

**If you get errors:**
- Make sure MongoDB is running (Step 1)
- Check your `.env` file exists in `server/` directory
- See TROUBLESHOOTING.md for more help

---

### Step 3: Start Backend Server

**Open a new terminal:**
```bash
cd server
npm start
```

**You should see:**
```
MongoDB Connected
Server running on port 5001
```

**Keep this terminal open!**

**If you get errors:**
- Make sure MongoDB is running
- Check port 5001 is not already in use
- Make sure all dependencies are installed: `npm install`

---

### Step 4: Start Frontend

**Open another new terminal:**
```bash
cd client
npm run dev
```

**You should see:**
```
VITE v7.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

**Open this URL in your browser**

---

### Step 5: Test Login

1. Go to: `http://localhost:5173`
2. You'll see the login page
3. Click **"Admin Login"** button
4. Enter:
   - Username: `admin`
   - Password: `admin123`
5. Click **"Sign In as Admin"**

**You should be redirected to the Admin Dashboard!**

**To test Hospital Login:**
1. Click **"Hospital User Login"** button
2. Enter:
   - Username: `hospital1`
   - Password: `hospital123`
3. Click **"Sign In as Hospital User"**

---

## ✅ Verification Checklist

- [ ] MongoDB is running
- [ ] Test users created (ran `node create_test_users.js`)
- [ ] Backend server running on port 5001
- [ ] Frontend running on port 5173
- [ ] Can login as admin
- [ ] Can login as hospital user

---

## 🔧 Still Not Working?

### Check Backend Server Logs

When you try to login, check the terminal where backend is running. You should see:
```
POST /api/auth/login 200
```

If you see errors, check:
1. MongoDB connection
2. JWT_SECRET in .env file
3. User exists in database

### Check Browser Console

1. Open DevTools (F12)
2. Go to Console tab
3. Try to login
4. Look for any red error messages
5. Go to Network tab
6. Find the `/api/auth/login` request
7. Check:
   - Status should be 200 (green)
   - Preview tab should show: `{token: "...", role: "...", hospitalName: "..."}`

### Test Backend API Directly

Open a new terminal and run:
```bash
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

**Should return:**
```json
{"token":"eyJhbGci...","role":"admin"}
```

If this works, the backend is fine. If not, check:
- MongoDB is running
- Users exist in database
- Backend server is running

---

## 📝 Default Credentials

**Admin:**
- Username: `admin`
- Password: `admin123`

**Hospital Users:**
- Username: `hospital1` (or `hospital2`, `hospital3`)
- Password: `hospital123`

---

## 🆘 Emergency Reset

If nothing works, try this complete reset:

```bash
# Stop everything (Ctrl+C in all terminals)

# Restart MongoDB
brew services restart mongodb-community  # macOS
# OR
sudo systemctl restart mongod  # Linux

# Clear and recreate users
cd server
# Delete users from MongoDB:
mongosh birth_registration --eval "db.users.deleteMany({})"
# Recreate users:
node create_test_users.js

# Start fresh
npm start
```

Then in another terminal:
```bash
cd client
npm run dev
```

Try logging in again!


## 🚀 Quick Fix Steps (In Order)

### Step 1: Make Sure MongoDB is Running

**macOS:**
```bash
brew services start mongodb-community
# OR if that doesn't work:
mongod --dbpath ~/data/db
```

**Check if MongoDB is running:**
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

---

### Step 2: Create Test Users

```bash
cd server
node create_test_users.js
```

**Expected output:**
```
MongoDB Connected
✅ Admin user created successfully.
   Username: admin
   Password: admin123
✅ Hospital user created: hospital1 (City General Hospital)
✅ Hospital user created: hospital2 (Metro Health Center)
✅ Hospital user created: hospital3 (Community Medical Center)

📋 Test Users Summary:
...
✅ Setup complete! You can now login to the system.
```

**If you get errors:**
- Make sure MongoDB is running (Step 1)
- Check your `.env` file exists in `server/` directory
- See TROUBLESHOOTING.md for more help

---

### Step 3: Start Backend Server

**Open a new terminal:**
```bash
cd server
npm start
```

**You should see:**
```
MongoDB Connected
Server running on port 5001
```

**Keep this terminal open!**

**If you get errors:**
- Make sure MongoDB is running
- Check port 5001 is not already in use
- Make sure all dependencies are installed: `npm install`

---

### Step 4: Start Frontend

**Open another new terminal:**
```bash
cd client
npm run dev
```

**You should see:**
```
VITE v7.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

**Open this URL in your browser**

---

### Step 5: Test Login

1. Go to: `http://localhost:5173`
2. You'll see the login page
3. Click **"Admin Login"** button
4. Enter:
   - Username: `admin`
   - Password: `admin123`
5. Click **"Sign In as Admin"**

**You should be redirected to the Admin Dashboard!**

**To test Hospital Login:**
1. Click **"Hospital User Login"** button
2. Enter:
   - Username: `hospital1`
   - Password: `hospital123`
3. Click **"Sign In as Hospital User"**

---

## ✅ Verification Checklist

- [ ] MongoDB is running
- [ ] Test users created (ran `node create_test_users.js`)
- [ ] Backend server running on port 5001
- [ ] Frontend running on port 5173
- [ ] Can login as admin
- [ ] Can login as hospital user

---

## 🔧 Still Not Working?

### Check Backend Server Logs

When you try to login, check the terminal where backend is running. You should see:
```
POST /api/auth/login 200
```

If you see errors, check:
1. MongoDB connection
2. JWT_SECRET in .env file
3. User exists in database

### Check Browser Console

1. Open DevTools (F12)
2. Go to Console tab
3. Try to login
4. Look for any red error messages
5. Go to Network tab
6. Find the `/api/auth/login` request
7. Check:
   - Status should be 200 (green)
   - Preview tab should show: `{token: "...", role: "...", hospitalName: "..."}`

### Test Backend API Directly

Open a new terminal and run:
```bash
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

**Should return:**
```json
{"token":"eyJhbGci...","role":"admin"}
```

If this works, the backend is fine. If not, check:
- MongoDB is running
- Users exist in database
- Backend server is running

---

## 📝 Default Credentials

**Admin:**
- Username: `admin`
- Password: `admin123`

**Hospital Users:**
- Username: `hospital1` (or `hospital2`, `hospital3`)
- Password: `hospital123`

---

## 🆘 Emergency Reset

If nothing works, try this complete reset:

```bash
# Stop everything (Ctrl+C in all terminals)

# Restart MongoDB
brew services restart mongodb-community  # macOS
# OR
sudo systemctl restart mongod  # Linux

# Clear and recreate users
cd server
# Delete users from MongoDB:
mongosh birth_registration --eval "db.users.deleteMany({})"
# Recreate users:
node create_test_users.js

# Start fresh
npm start
```

Then in another terminal:
```bash
cd client
npm run dev
```

Try logging in again!

