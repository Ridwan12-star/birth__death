# 🚀 Quick Start: MongoDB Atlas Setup

## 3-Step Setup

### Step 1: Get Your Atlas Connection String

1. Go to: https://cloud.mongodb.com/
2. Login to your account
3. Click **"Database"** → Click **"Connect"** on your cluster
4. Choose **"Connect your application"**
5. Copy the connection string

**It looks like:**
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

### Step 2: Update Connection String

**Important:** Replace:
- `<username>` → your database username
- `<password>` → your database password
- Add database name: `/birth_registration` before the `?`

**Example:**
```
mongodb+srv://admin:mypassword123@cluster0.abc123.mongodb.net/birth_registration?retryWrites=true&w=majority
```

### Step 3: Create .env File

**Option A: Manual (Recommended)**

Create `server/.env`:
```env
MONGO_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/birth_registration?retryWrites=true&w=majority
JWT_SECRET=any-random-string-here
PORT=5001
```

**Option B: Interactive Setup**
```bash
cd server
node setup_atlas_env.js
# Follow the prompts
```

## ✅ Test It

```bash
cd server
npm start
```

Should see: `✅ MongoDB Connected (Atlas)`

Then create users:
```bash
node create_test_users.js
```

## 🔒 Don't Forget

1. **Whitelist your IP** in Atlas → Network Access
2. **Never commit .env file** (already in .gitignore)
3. **Use strong password** for database user

## 🆘 Need Help?

See `MONGODB_ATLAS_SETUP.md` for detailed instructions!



