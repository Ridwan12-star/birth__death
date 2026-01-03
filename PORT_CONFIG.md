# Port Configuration

## Current Setup

- **Frontend (Vite):** Port 5173 (or any available port Vite assigns)
- **Backend (Express):** Port 5001

## Why Port 5001?

Port 5000 is already in use on your system, so the backend runs on port 5001. The frontend proxy is configured to forward `/api` requests to `http://localhost:5001`.

## Configuration Files

### Backend Port
- **File:** `server/server.js`
- **Default:** `process.env.PORT || 5001`
- **Change:** Set `PORT=5001` in `server/.env` or change the default in `server.js`

### Frontend Proxy
- **File:** `client/vite.config.js`
- **Target:** `http://localhost:5001`
- **Change:** Update the `target` value if you change the backend port

## To Change Ports

If you want to use different ports:

1. **Change Backend Port:**
   ```javascript
   // server/server.js
   const PORT = process.env.PORT || 5001; // Change 5001 to your desired port
   ```

2. **Update Frontend Proxy:**
   ```javascript
   // client/vite.config.js
   proxy: {
     '/api': {
       target: 'http://localhost:5001', // Change to match backend port
       changeOrigin: true,
     },
   }
   ```

3. **Restart both servers**

## Verify Configuration

1. Backend should show: `Server running on port 5001`
2. Frontend proxy should target: `http://localhost:5001`
3. API calls from frontend will go to: `http://localhost:5001/api/*`

## Troubleshooting

### Port Already in Use Error

If you get "port already in use":
```bash
# Find what's using the port
lsof -i :5001

# Kill the process (replace PID with actual process ID)
kill -9 PID

# Or on macOS/Linux, kill all node processes (be careful!)
pkill -f node
```

### Port Mismatch

If API calls fail:
1. Check backend is running on port 5001
2. Check `vite.config.js` proxy target matches backend port
3. Restart frontend dev server after changing vite.config.js


## Current Setup

- **Frontend (Vite):** Port 5173 (or any available port Vite assigns)
- **Backend (Express):** Port 5001

## Why Port 5001?

Port 5000 is already in use on your system, so the backend runs on port 5001. The frontend proxy is configured to forward `/api` requests to `http://localhost:5001`.

## Configuration Files

### Backend Port
- **File:** `server/server.js`
- **Default:** `process.env.PORT || 5001`
- **Change:** Set `PORT=5001` in `server/.env` or change the default in `server.js`

### Frontend Proxy
- **File:** `client/vite.config.js`
- **Target:** `http://localhost:5001`
- **Change:** Update the `target` value if you change the backend port

## To Change Ports

If you want to use different ports:

1. **Change Backend Port:**
   ```javascript
   // server/server.js
   const PORT = process.env.PORT || 5001; // Change 5001 to your desired port
   ```

2. **Update Frontend Proxy:**
   ```javascript
   // client/vite.config.js
   proxy: {
     '/api': {
       target: 'http://localhost:5001', // Change to match backend port
       changeOrigin: true,
     },
   }
   ```

3. **Restart both servers**

## Verify Configuration

1. Backend should show: `Server running on port 5001`
2. Frontend proxy should target: `http://localhost:5001`
3. API calls from frontend will go to: `http://localhost:5001/api/*`

## Troubleshooting

### Port Already in Use Error

If you get "port already in use":
```bash
# Find what's using the port
lsof -i :5001

# Kill the process (replace PID with actual process ID)
kill -9 PID

# Or on macOS/Linux, kill all node processes (be careful!)
pkill -f node
```

### Port Mismatch

If API calls fail:
1. Check backend is running on port 5001
2. Check `vite.config.js` proxy target matches backend port
3. Restart frontend dev server after changing vite.config.js



