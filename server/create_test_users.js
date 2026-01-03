const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const dotenv = require('dotenv');

dotenv.config();

const mongoURI = process.env.MONGO_URI;

if (!mongoURI) {
    console.error('❌ MONGO_URI not found!');
    console.error('   Please create a .env file with your MongoDB Atlas connection string.');
    console.error('   See MONGODB_ATLAS_SETUP.md for instructions.');
    process.exit(1);
}

mongoose.connect(mongoURI)
    .then(async () => {
        console.log('MongoDB Connected');

        // Create Admin User
        const existingAdmin = await User.findOne({ username: 'admin' });
        if (!existingAdmin) {
            const hashedAdminPassword = await bcrypt.hash('admin123', 10);
            const admin = new User({
                username: 'admin',
                password: hashedAdminPassword,
                role: 'admin'
            });
            await admin.save();
            console.log('✅ Admin user created successfully.');
            console.log('   Username: admin');
            console.log('   Password: admin123');
        } else {
            console.log('ℹ️  Admin user "admin" already exists.');
        }

        // Create Hospital Users
        const hospitals = [
            { username: 'hospital1', password: 'hospital123', hospitalName: 'City General Hospital' },
            { username: 'hospital2', password: 'hospital123', hospitalName: 'Metro Health Center' },
            { username: 'hospital3', password: 'hospital123', hospitalName: 'Community Medical Center' }
        ];

        for (const hospital of hospitals) {
            const existingUser = await User.findOne({ username: hospital.username });
            if (!existingUser) {
                const hashedPassword = await bcrypt.hash(hospital.password, 10);
                const user = new User({
                    username: hospital.username,
                    password: hashedPassword,
                    role: 'hospital',
                    hospitalName: hospital.hospitalName
                });
                await user.save();
                console.log(`✅ Hospital user created: ${hospital.username} (${hospital.hospitalName})`);
            } else {
                console.log(`ℹ️  Hospital user "${hospital.username}" already exists.`);
            }
        }

        console.log('\n📋 Test Users Summary:');
        console.log('\n🔴 Admin Login:');
        console.log('   Username: admin');
        console.log('   Password: admin123');
        console.log('\n🏥 Hospital User Logins:');
        hospitals.forEach(h => {
            console.log(`   Username: ${h.username} | Password: hospital123 | Hospital: ${h.hospitalName}`);
        });
        console.log('\n✅ Setup complete! You can now login to the system.');

        mongoose.disconnect();
    })
    .catch(err => {
        console.error('❌ Database connection error:', err);
        process.exit(1);
    });



