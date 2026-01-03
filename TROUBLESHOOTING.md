# Troubleshooting Login Issues

## Common Issues and Solutions

### 1. MongoDB Connection Error

**Error:** `MongooseServerSelectionError: connect EPERM`

**Solution:**
- Make sure MongoDB is installed and running on your system
- Start MongoDB:
  ```bash
  # On macOS (if installed via Homebrew):
  brew services start mongodb-community
  
  # Or start manually:
  mongod
  
  # On Linux:
  sudo systemctl start mongod
  
  # On Windows:
  # Start MongoDB from Services or run: mongod
  ```

### 2. Backend Server Not Running

**Error:** `Network error` or `Failed to fetch`

**Solution:**
1. Check if backend server is running:
   ```bash
   cd server
   npm start
   # Should see: "Server running on port 5001"
   # Should see: "MongoDB Connected"
   ```

2. Verify server is accessible:
   - Open browser: `http://localhost:5001`
   - Should see: "Birth and Death Registration API is running"

### 3. No Users in Database

**Error:** `User not found` or login fails silently

**Solution:**
1. Create test users:
   ```bash
   cd server
   node create_test_users.js
   ```

2. Verify users were created:
   - Should see success messages for admin and hospital users
   - If you see "already exists", that's okay - users are there

### 4. Port Mismatch

**Issue:** Frontend can't connect to backend

**Check:**
- Backend should run on port **5001** (check `server/server.js`)
- Frontend proxy expects port **5001** (check `client/vite.config.js`)

### 5. CORS Errors

**Error:** `CORS policy` errors in browser console

**Solution:**
- Make sure `cors` is installed: `npm install cors` in server directory
- Check `server/server.js` has: `app.use(cors());`

### 6. Environment Variables Missing

**Error:** JWT errors or database connection issues

**Solution:**
Create a `.env` file in the `server` directory:
```env
MONGO_URI=mongodb://localhost:27017/birth_registration
JWT_SECRET=your-secret-key-change-this-in-production
PORT=5001
```

## Step-by-Step Setup Checklist

### ✅ Backend Setup

1. **Install MongoDB** (if not already installed)
   ```bash
   # macOS
   brew tap mongodb/brew
   brew install mongodb-community
   
   # Start MongoDB
   brew services start mongodb-community
   ```

2. **Install Backend Dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Create .env file**
   ```bash
   cd server
   # Create .env file with:
   # MONGO_URI=mongodb://localhost:27017/birth_registration
   # JWT_SECRET=your-secret-key-here
   # PORT=5001
   ```

4. **Create Test Users**
   ```bash
   cd server
   node create_test_users.js
   ```
   - Should create admin and hospital users
   - Note the credentials printed

5. **Start Backend Server**
   ```bash
   cd server
   npm start
   # Should see: "MongoDB Connected"
   # Should see: "Server running on port 5001"
   ```

### ✅ Frontend Setup

1. **Install Frontend Dependencies**
   ```bash
   cd client
   npm install
   ```

2. **Start Frontend**
   ```bash
   cd client
   npm run dev
   ```
   - Should open on `http://localhost:5173`

3. **Verify Connection**
   - Open browser console (F12)
   - Try to login
   - Check for any errors in console

## Testing the Login

### Test 1: Backend API Directly
```bash
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

**Expected Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "role": "admin",
  "hospitalName": null
}
```

### Test 2: Check MongoDB
```bash
# Connect to MongoDB
mongosh

# Switch to database
use birth_registration

# Check users
db.users.find().pretty()

# Should see admin and hospital users
```

### Test 3: Frontend Login
1. Open `http://localhost:5173`
2. Select "Admin Login"
3. Enter: `admin` / `admin123`
4. Click "Sign In"
5. Should redirect to `/admin` dashboard

## Debug Mode

### Enable Console Logging

Add to `client/src/context/AuthContext.jsx` (temporary):
```javascript
const login = async (username, password) => {
    console.log('Attempting login:', username);
    try {
        const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password }),
        });
        console.log('Response status:', res.status);
        const data = await res.json();
        console.log('Response data:', data);
        // ... rest of code
    }
};
```

### Check Browser Network Tab
1. Open DevTools (F12)
2. Go to Network tab
3. Try to login
4. Look for `/api/auth/login` request
5. Check:
   - Status code (should be 200)
   - Response body (should have token)
   - Request payload (should have username/password)

## Still Not Working?

1. **Clear Browser Cache**
   - Clear localStorage
   - Clear cookies
   - Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

2. **Check All Services Running**
   ```bash
   # Check MongoDB
   ps aux | grep mongod
   
   # Check Node server
   ps aux | grep node
   ```

3. **Verify Ports**
   ```bash
   # Check what's using port 5001
   lsof -i :5001
   
   # Check what's using port 5173
   lsof -i :5173
   ```

4. **Check Server Logs**
   - Look at terminal where backend is running
   - Should see request logs when you try to login

5. **Try Manual Registration**
   ```bash
   curl -X POST http://localhost:5001/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{"username":"test","password":"test123","role":"hospital","hospitalName":"Test Hospital"}'
   ```
   Then try logging in with: `test` / `test123`


## Common Issues and Solutions

### 1. MongoDB Connection Error

**Error:** `MongooseServerSelectionError: connect EPERM`

**Solution:**
- Make sure MongoDB is installed and running on your system
- Start MongoDB:
  ```bash
  # On macOS (if installed via Homebrew):
  brew services start mongodb-community
  
  # Or start manually:
  mongod
  
  # On Linux:
  sudo systemctl start mongod
  
  # On Windows:
  # Start MongoDB from Services or run: mongod
  ```

### 2. Backend Server Not Running

**Error:** `Network error` or `Failed to fetch`

**Solution:**
1. Check if backend server is running:
   ```bash
   cd server
   npm start
   # Should see: "Server running on port 5001"
   # Should see: "MongoDB Connected"
   ```

2. Verify server is accessible:
   - Open browser: `http://localhost:5001`
   - Should see: "Birth and Death Registration API is running"

### 3. No Users in Database

**Error:** `User not found` or login fails silently

**Solution:**
1. Create test users:
   ```bash
   cd server
   node create_test_users.js
   ```

2. Verify users were created:
   - Should see success messages for admin and hospital users
   - If you see "already exists", that's okay - users are there

### 4. Port Mismatch

**Issue:** Frontend can't connect to backend

**Check:**
- Backend should run on port **5001** (check `server/server.js`)
- Frontend proxy expects port **5001** (check `client/vite.config.js`)

### 5. CORS Errors

**Error:** `CORS policy` errors in browser console

**Solution:**
- Make sure `cors` is installed: `npm install cors` in server directory
- Check `server/server.js` has: `app.use(cors());`

### 6. Environment Variables Missing

**Error:** JWT errors or database connection issues

**Solution:**
Create a `.env` file in the `server` directory:
```env
MONGO_URI=mongodb://localhost:27017/birth_registration
JWT_SECRET=your-secret-key-change-this-in-production
PORT=5001
```

## Step-by-Step Setup Checklist

### ✅ Backend Setup

1. **Install MongoDB** (if not already installed)
   ```bash
   # macOS
   brew tap mongodb/brew
   brew install mongodb-community
   
   # Start MongoDB
   brew services start mongodb-community
   ```

2. **Install Backend Dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Create .env file**
   ```bash
   cd server
   # Create .env file with:
   # MONGO_URI=mongodb://localhost:27017/birth_registration
   # JWT_SECRET=your-secret-key-here
   # PORT=5001
   ```

4. **Create Test Users**
   ```bash
   cd server
   node create_test_users.js
   ```
   - Should create admin and hospital users
   - Note the credentials printed

5. **Start Backend Server**
   ```bash
   cd server
   npm start
   # Should see: "MongoDB Connected"
   # Should see: "Server running on port 5001"
   ```

### ✅ Frontend Setup

1. **Install Frontend Dependencies**
   ```bash
   cd client
   npm install
   ```

2. **Start Frontend**
   ```bash
   cd client
   npm run dev
   ```
   - Should open on `http://localhost:5173`

3. **Verify Connection**
   - Open browser console (F12)
   - Try to login
   - Check for any errors in console

## Testing the Login

### Test 1: Backend API Directly
```bash
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

**Expected Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "role": "admin",
  "hospitalName": null
}
```

### Test 2: Check MongoDB
```bash
# Connect to MongoDB
mongosh

# Switch to database
use birth_registration

# Check users
db.users.find().pretty()

# Should see admin and hospital users
```

### Test 3: Frontend Login
1. Open `http://localhost:5173`
2. Select "Admin Login"
3. Enter: `admin` / `admin123`
4. Click "Sign In"
5. Should redirect to `/admin` dashboard

## Debug Mode

### Enable Console Logging

Add to `client/src/context/AuthContext.jsx` (temporary):
```javascript
const login = async (username, password) => {
    console.log('Attempting login:', username);
    try {
        const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password }),
        });
        console.log('Response status:', res.status);
        const data = await res.json();
        console.log('Response data:', data);
        // ... rest of code
    }
};
```

### Check Browser Network Tab
1. Open DevTools (F12)
2. Go to Network tab
3. Try to login
4. Look for `/api/auth/login` request
5. Check:
   - Status code (should be 200)
   - Response body (should have token)
   - Request payload (should have username/password)

## Still Not Working?

1. **Clear Browser Cache**
   - Clear localStorage
   - Clear cookies
   - Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

2. **Check All Services Running**
   ```bash
   # Check MongoDB
   ps aux | grep mongod
   
   # Check Node server
   ps aux | grep node
   ```

3. **Verify Ports**
   ```bash
   # Check what's using port 5001
   lsof -i :5001
   
   # Check what's using port 5173
   lsof -i :5173
   ```

4. **Check Server Logs**
   - Look at terminal where backend is running
   - Should see request logs when you try to login

5. **Try Manual Registration**
   ```bash
   curl -X POST http://localhost:5001/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{"username":"test","password":"test123","role":"hospital","hospitalName":"Test Hospital"}'
   ```
   Then try logging in with: `test` / `test123`

