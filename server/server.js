const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
const mongoURI = process.env.MONGO_URI;

if (!mongoURI) {
    console.error('❌ MONGO_URI not found in environment variables!');
    console.error('\n💡 Please create a .env file in the server directory:');
    console.error('   MONGO_URI=your-mongodb-atlas-connection-string');
    console.error('   JWT_SECRET=your-secret-key');
    console.error('   PORT=5001');
    console.error('\n📖 See MONGODB_ATLAS_SETUP.md for detailed instructions\n');
    process.exit(1);
}

mongoose.connect(mongoURI)
    .then(() => console.log('✅ MongoDB Connected (Atlas)'))
    .catch(err => {
        console.error('❌ MongoDB Connection Error:', err.message);
        console.error('\n💡 Common solutions:');
        console.error('   1. Check your MONGO_URI in .env file is correct');
        console.error('   2. Verify MongoDB Atlas cluster is running');
        console.error('   3. Check your IP is whitelisted in Atlas Network Access');
        console.error('   4. Verify username and password in connection string');
        console.error('   5. Make sure database name is included in connection string');
        console.error('\n📖 See MONGODB_ATLAS_SETUP.md for detailed instructions\n');
        process.exit(1);
    });

// Routes
const authRoutes = require('./routes/auth');
const recordRoutes = require('./routes/records');

app.use('/api/auth', authRoutes);
app.use('/api/records', recordRoutes);

app.get('/', (req, res) => {
    res.send('Birth and Death Registration API is running');
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
