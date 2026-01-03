const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '.env');
const envExample = `MONGO_URI=mongodb://localhost:27017/birth_registration
JWT_SECRET=your-secret-key-change-this-in-production
PORT=5001
`;

if (fs.existsSync(envPath)) {
    console.log('✅ .env file already exists');
    console.log('   Location:', envPath);
} else {
    fs.writeFileSync(envPath, envExample);
    console.log('✅ Created .env file');
    console.log('   Location:', envPath);
    console.log('\n📝 Please review and update the .env file if needed:');
    console.log('   - MONGO_URI: MongoDB connection string');
    console.log('   - JWT_SECRET: Change to a random secret key');
    console.log('   - PORT: Server port (default: 5001)');
}

const path = require('path');

const envPath = path.join(__dirname, '.env');
const envExample = `MONGO_URI=mongodb://localhost:27017/birth_registration
JWT_SECRET=your-secret-key-change-this-in-production
PORT=5001
`;

if (fs.existsSync(envPath)) {
    console.log('✅ .env file already exists');
    console.log('   Location:', envPath);
} else {
    fs.writeFileSync(envPath, envExample);
    console.log('✅ Created .env file');
    console.log('   Location:', envPath);
    console.log('\n📝 Please review and update the .env file if needed:');
    console.log('   - MONGO_URI: MongoDB connection string');
    console.log('   - JWT_SECRET: Change to a random secret key');
    console.log('   - PORT: Server port (default: 5001)');
}



