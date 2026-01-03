# MongoDB Atlas Setup Guide

## 🎯 Using MongoDB Atlas (Cloud Database)

No need to install or run MongoDB locally! Atlas is a free cloud database service.

## Step 1: Create MongoDB Atlas Account

1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up (it's free)
3. Verify your email

## Step 2: Create a Free Cluster

1. After login, click **"Build a Database"**
2. Choose **FREE (M0) Shared** cluster
3. Select a cloud provider and region (choose closest to you)
4. Click **"Create"** (cluster name is optional)
5. Wait 3-5 minutes for cluster to be created

## Step 3: Create Database User

1. Go to **"Database Access"** (left sidebar)
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication
4. Enter username and password (save these!)
5. Set privileges to **"Atlas Admin"** or **"Read and write to any database"**
6. Click **"Add User"**

**Example:**
- Username: `admin`
- Password: `your-secure-password-123` (save this!)

## Step 4: Configure Network Access

1. Go to **"Network Access"** (left sidebar)
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (for development)
   - Or add your specific IP address
4. Click **"Confirm"**

## Step 5: Get Connection String

1. Go to **"Database"** (left sidebar)
2. Click **"Connect"** on your cluster
3. Choose **"Connect your application"**
4. Select **"Node.js"** and version **"4.1 or later"**
5. Copy the connection string

**It looks like:**
```
mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

## Step 6: Update Your Connection String

Replace `<username>` and `<password>` with your database user credentials:

**Example:**
```
mongodb+srv://admin:your-secure-password-123@cluster0.xxxxx.mongodb.net/birth_registration?retryWrites=true&w=majority
```

**Important:** Add your database name before the `?` (e.g., `birth_registration`)

## Step 7: Configure Your Project

### Option A: Create .env File Manually

Create a file `server/.env`:

```env
MONGO_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/birth_registration?retryWrites=true&w=majority
JWT_SECRET=your-secret-key-change-this-in-production
PORT=5001
```

### Option B: Use Setup Script

```bash
cd server
node setup_env.js
# Then edit .env file and replace MONGO_URI with your Atlas connection string
```

## Step 8: Test Connection

```bash
cd server
npm start
```

You should see:
```
✅ MongoDB Connected
Server running on port 5001
```

## Step 9: Create Test Users

```bash
cd server
node create_test_users.js
```

Should see users created successfully!

## 🔒 Security Notes

1. **Never commit `.env` file to git** (it's already in .gitignore)
2. **Use strong passwords** for database user
3. **Restrict IP access** in production (not "Allow Access from Anywhere")
4. **Change JWT_SECRET** to a random string

## 🆘 Troubleshooting

### Error: "Authentication failed"

- Check username and password in connection string
- Make sure you URL-encoded special characters in password
- Verify database user has correct permissions

### Error: "IP not whitelisted"

- Go to "Network Access" in Atlas
- Add your current IP address or use "Allow Access from Anywhere"

### Error: "Invalid connection string"

- Make sure connection string includes database name: `/birth_registration`
- Check for typos in username/password
- Verify cluster is fully created (not still provisioning)

### Error: "Timeout"

- Check your internet connection
- Verify cluster is running (green status in Atlas)
- Check network access settings

## ✅ Quick Checklist

- [ ] MongoDB Atlas account created
- [ ] Free cluster created and running (green status)
- [ ] Database user created (username + password saved)
- [ ] Network access configured (IP whitelisted)
- [ ] Connection string copied and updated with credentials
- [ ] `.env` file created with MONGO_URI
- [ ] Backend server starts successfully
- [ ] Test users created

## 📝 Example .env File

```env
MONGO_URI=mongodb+srv://myuser:mypassword123@cluster0.abc123.mongodb.net/birth_registration?retryWrites=true&w=majority
JWT_SECRET=my-super-secret-jwt-key-12345
PORT=5001
```

**Important:** Replace `myuser`, `mypassword123`, and `cluster0.abc123` with your actual values!



