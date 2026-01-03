const mongoose = require('mongoose');
const User = require('./models/User');
const dotenv = require('dotenv');

dotenv.config();

console.log('🔍 Checking Setup...\n');

// Check 1: MongoDB Connection
console.log('1. Testing MongoDB Connection...');
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/birth_registration')
    .then(async () => {
        console.log('   ✅ MongoDB Connected\n');

        // Check 2: Database exists
        console.log('2. Checking Database...');
        const collections = await mongoose.connection.db.listCollections().toArray();
        console.log(`   ✅ Database accessible (${collections.length} collections)\n`);

        // Check 3: Users exist
        console.log('3. Checking Users...');
        const users = await User.find();
        
        if (users.length === 0) {
            console.log('   ❌ No users found!');
            console.log('   👉 Run: node create_test_users.js\n');
        } else {
            console.log(`   ✅ Found ${users.length} user(s):\n`);
            
            users.forEach(user => {
                console.log(`      - ${user.username} (${user.role})`);
                if (user.hospitalName) {
                    console.log(`        Hospital: ${user.hospitalName}`);
                }
            });
            console.log();
        }

        // Check 4: Admin user exists
        console.log('4. Checking Admin User...');
        const admin = await User.findOne({ username: 'admin', role: 'admin' });
        if (admin) {
            console.log('   ✅ Admin user exists\n');
        } else {
            console.log('   ❌ Admin user not found!');
            console.log('   👉 Run: node create_test_users.js\n');
        }

        // Check 5: Hospital users exist
        console.log('5. Checking Hospital Users...');
        const hospitals = await User.find({ role: 'hospital' });
        if (hospitals.length > 0) {
            console.log(`   ✅ Found ${hospitals.length} hospital user(s)\n`);
        } else {
            console.log('   ❌ No hospital users found!');
            console.log('   👉 Run: node create_test_users.js\n');
        }

        // Summary
        console.log('📋 Summary:');
        console.log('   Database: ✅');
        console.log(`   Users: ${users.length > 0 ? '✅' : '❌'} (${users.length} found)`);
        console.log(`   Admin: ${admin ? '✅' : '❌'}`);
        console.log(`   Hospitals: ${hospitals.length > 0 ? '✅' : '❌'} (${hospitals.length} found)\n`);

        if (users.length === 0) {
            console.log('❌ SETUP INCOMPLETE');
            console.log('   Run: node create_test_users.js\n');
        } else {
            console.log('✅ SETUP LOOKS GOOD!');
            console.log('   Make sure backend server is running: npm start\n');
        }

        mongoose.disconnect();
        process.exit(0);
    })
    .catch(err => {
        console.log('   ❌ MongoDB Connection Failed!');
        console.log('   Error:', err.message);
        console.log('\n💡 Solutions:');
        console.log('   1. Make sure MongoDB is running');
        console.log('   2. Check MONGO_URI in .env file');
        console.log('   3. Try: brew services start mongodb-community (macOS)');
        console.log('   4. Try: mongod (start MongoDB manually)\n');
        process.exit(1);
    });

const User = require('./models/User');
const dotenv = require('dotenv');

dotenv.config();

console.log('🔍 Checking Setup...\n');

// Check 1: MongoDB Connection
console.log('1. Testing MongoDB Connection...');
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/birth_registration')
    .then(async () => {
        console.log('   ✅ MongoDB Connected\n');

        // Check 2: Database exists
        console.log('2. Checking Database...');
        const collections = await mongoose.connection.db.listCollections().toArray();
        console.log(`   ✅ Database accessible (${collections.length} collections)\n`);

        // Check 3: Users exist
        console.log('3. Checking Users...');
        const users = await User.find();
        
        if (users.length === 0) {
            console.log('   ❌ No users found!');
            console.log('   👉 Run: node create_test_users.js\n');
        } else {
            console.log(`   ✅ Found ${users.length} user(s):\n`);
            
            users.forEach(user => {
                console.log(`      - ${user.username} (${user.role})`);
                if (user.hospitalName) {
                    console.log(`        Hospital: ${user.hospitalName}`);
                }
            });
            console.log();
        }

        // Check 4: Admin user exists
        console.log('4. Checking Admin User...');
        const admin = await User.findOne({ username: 'admin', role: 'admin' });
        if (admin) {
            console.log('   ✅ Admin user exists\n');
        } else {
            console.log('   ❌ Admin user not found!');
            console.log('   👉 Run: node create_test_users.js\n');
        }

        // Check 5: Hospital users exist
        console.log('5. Checking Hospital Users...');
        const hospitals = await User.find({ role: 'hospital' });
        if (hospitals.length > 0) {
            console.log(`   ✅ Found ${hospitals.length} hospital user(s)\n`);
        } else {
            console.log('   ❌ No hospital users found!');
            console.log('   👉 Run: node create_test_users.js\n');
        }

        // Summary
        console.log('📋 Summary:');
        console.log('   Database: ✅');
        console.log(`   Users: ${users.length > 0 ? '✅' : '❌'} (${users.length} found)`);
        console.log(`   Admin: ${admin ? '✅' : '❌'}`);
        console.log(`   Hospitals: ${hospitals.length > 0 ? '✅' : '❌'} (${hospitals.length} found)\n`);

        if (users.length === 0) {
            console.log('❌ SETUP INCOMPLETE');
            console.log('   Run: node create_test_users.js\n');
        } else {
            console.log('✅ SETUP LOOKS GOOD!');
            console.log('   Make sure backend server is running: npm start\n');
        }

        mongoose.disconnect();
        process.exit(0);
    })
    .catch(err => {
        console.log('   ❌ MongoDB Connection Failed!');
        console.log('   Error:', err.message);
        console.log('\n💡 Solutions:');
        console.log('   1. Make sure MongoDB is running');
        console.log('   2. Check MONGO_URI in .env file');
        console.log('   3. Try: brew services start mongodb-community (macOS)');
        console.log('   4. Try: mongod (start MongoDB manually)\n');
        process.exit(1);
    });



