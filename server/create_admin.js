const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const dotenv = require('dotenv');

dotenv.config();

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/birth_registration')
    .then(async () => {
        console.log('MongoDB Connected');

        // Check if admin already exists
        const existingAdmin = await User.findOne({ username: 'admin' });
        if (existingAdmin) {
            console.log('Admin user "admin" already exists.');
            mongoose.disconnect();
            return;
        }

        const hashedPassword = await bcrypt.hash('password123', 10);
        const admin = new User({
            username: 'admin',
            password: hashedPassword,
            role: 'admin'
        });

        try {
            await admin.save();
            console.log('Admin user created successfully.');
            console.log('Username: admin');
            console.log('Password: password123');
        } catch (e) {
            console.error('Error creating admin:', e.message);
        }
        mongoose.disconnect();
    })
    .catch(err => {
        console.error('Database connection error:', err);
        process.exit(1);
    });
