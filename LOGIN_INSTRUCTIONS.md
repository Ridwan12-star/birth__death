# Login Instructions

## Quick Start

### 1. Setup Test Users (Backend)

First, you need to create test users in the database. Run this command in the `server` directory:

```bash
cd server
node create_test_users.js
```

This will create:
- **1 Admin user**
- **3 Hospital users**

### 2. Start the Backend Server

```bash
cd server
npm install  # if you haven't already
npm start
# or for development with auto-reload:
npm run dev
```

The server will run on `http://localhost:5001`

### 3. Start the Frontend

```bash
cd client
npm install  # if you haven't already
npm run dev
```

The frontend will run on `http://localhost:5173` (or another port if 5173 is busy)

## Login Credentials

### 🔴 Admin Login

**Username:** `admin`  
**Password:** `admin123`

**What you can do:**
- Review all submitted birth and death registrations
- Approve or reject submissions
- View dashboard statistics
- Add rejection reasons when rejecting records

### 🏥 Hospital User Login

**Hospital 1:**
- **Username:** `hospital1`
- **Password:** `hospital123`
- **Hospital:** City General Hospital

**Hospital 2:**
- **Username:** `hospital2`
- **Password:** `hospital123`
- **Hospital:** Metro Health Center

**Hospital 3:**
- **Username:** `hospital3`
- **Password:** `hospital123`
- **Hospital:** Community Medical Center

**What you can do:**
- Submit new birth or death registrations
- View your submission history
- See approval/rejection status
- Download certificates for approved records
- View rejection reasons and resubmit if needed

## How to Login

1. Open the application in your browser (usually `http://localhost:5173`)
2. You'll see the login page with two options:
   - **Admin Login** - Click this for admin access
   - **Hospital User Login** - Click this for hospital user access

3. Enter your credentials:
   - For Admin: Use `admin` / `admin123`
   - For Hospital: Use any of the hospital usernames above with `hospital123`

4. Click "Sign In" and you'll be redirected to the appropriate dashboard

## Troubleshooting

### Can't login?
- Make sure the backend server is running
- Check that you've created the test users (`node create_test_users.js`)
- Verify your MongoDB connection is working
- Check the browser console for any error messages

### Wrong dashboard?
- The system automatically redirects you based on your user role
- If you select "Admin Login" but login with a hospital account, you'll see a helpful error message
- The system will auto-switch to the correct login type for you

### Need to create more users?
You can use the backend API to create users, or modify `create_test_users.js` and run it again.

## Testing the System

### As Hospital User:
1. Login with `hospital1` / `hospital123`
2. Click "New Registration"
3. Fill out a birth or death registration form
4. Submit the record
5. The record will appear with "Pending" status

### As Admin:
1. Login with `admin` / `admin123`
2. You'll see all pending submissions in the dashboard
3. Click "Review" on any pending record
4. Approve or reject the submission
5. If approved, the hospital user can download the certificate

### Full Flow:
1. **Hospital User** submits a registration → Status: Pending
2. **Admin** reviews and approves/rejects → Status: Approved/Rejected
3. **Hospital User** sees the status update
4. **Hospital User** can download certificate if approved

## Environment Setup

Make sure you have a `.env` file in the `server` directory with:

```
MONGO_URI=mongodb://localhost:27017/birth_registration
JWT_SECRET=your-secret-key-here
PORT=5001
```


## Quick Start

### 1. Setup Test Users (Backend)

First, you need to create test users in the database. Run this command in the `server` directory:

```bash
cd server
node create_test_users.js
```

This will create:
- **1 Admin user**
- **3 Hospital users**

### 2. Start the Backend Server

```bash
cd server
npm install  # if you haven't already
npm start
# or for development with auto-reload:
npm run dev
```

The server will run on `http://localhost:5001`

### 3. Start the Frontend

```bash
cd client
npm install  # if you haven't already
npm run dev
```

The frontend will run on `http://localhost:5173` (or another port if 5173 is busy)

## Login Credentials

### 🔴 Admin Login

**Username:** `admin`  
**Password:** `admin123`

**What you can do:**
- Review all submitted birth and death registrations
- Approve or reject submissions
- View dashboard statistics
- Add rejection reasons when rejecting records

### 🏥 Hospital User Login

**Hospital 1:**
- **Username:** `hospital1`
- **Password:** `hospital123`
- **Hospital:** City General Hospital

**Hospital 2:**
- **Username:** `hospital2`
- **Password:** `hospital123`
- **Hospital:** Metro Health Center

**Hospital 3:**
- **Username:** `hospital3`
- **Password:** `hospital123`
- **Hospital:** Community Medical Center

**What you can do:**
- Submit new birth or death registrations
- View your submission history
- See approval/rejection status
- Download certificates for approved records
- View rejection reasons and resubmit if needed

## How to Login

1. Open the application in your browser (usually `http://localhost:5173`)
2. You'll see the login page with two options:
   - **Admin Login** - Click this for admin access
   - **Hospital User Login** - Click this for hospital user access

3. Enter your credentials:
   - For Admin: Use `admin` / `admin123`
   - For Hospital: Use any of the hospital usernames above with `hospital123`

4. Click "Sign In" and you'll be redirected to the appropriate dashboard

## Troubleshooting

### Can't login?
- Make sure the backend server is running
- Check that you've created the test users (`node create_test_users.js`)
- Verify your MongoDB connection is working
- Check the browser console for any error messages

### Wrong dashboard?
- The system automatically redirects you based on your user role
- If you select "Admin Login" but login with a hospital account, you'll see a helpful error message
- The system will auto-switch to the correct login type for you

### Need to create more users?
You can use the backend API to create users, or modify `create_test_users.js` and run it again.

## Testing the System

### As Hospital User:
1. Login with `hospital1` / `hospital123`
2. Click "New Registration"
3. Fill out a birth or death registration form
4. Submit the record
5. The record will appear with "Pending" status

### As Admin:
1. Login with `admin` / `admin123`
2. You'll see all pending submissions in the dashboard
3. Click "Review" on any pending record
4. Approve or reject the submission
5. If approved, the hospital user can download the certificate

### Full Flow:
1. **Hospital User** submits a registration → Status: Pending
2. **Admin** reviews and approves/rejects → Status: Approved/Rejected
3. **Hospital User** sees the status update
4. **Hospital User** can download certificate if approved

## Environment Setup

Make sure you have a `.env` file in the `server` directory with:

```
MONGO_URI=mongodb://localhost:27017/birth_registration
JWT_SECRET=your-secret-key-here
PORT=5001
```

