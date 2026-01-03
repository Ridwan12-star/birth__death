const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const envPath = path.join(__dirname, '.env');

console.log('🔧 MongoDB Atlas Setup\n');
console.log('This will help you create a .env file with your Atlas connection string.\n');
console.log('📋 You need:');
console.log('  1. Your MongoDB Atlas connection string');
console.log('  2. A JWT secret key (any random string)\n');
console.log('Get your connection string from: https://cloud.mongodb.com/');
console.log('  → Database → Connect → Connect your application\n');

rl.question('Enter your MongoDB Atlas connection string (with password):\n> ', (mongoURI) => {
  mongoURI = mongoURI.trim();
  
  // Validate connection string
  if (!mongoURI.startsWith('mongodb+srv://')) {
    console.log('\n⚠️  Warning: Connection string should start with mongodb+srv://');
    console.log('   But continuing anyway...\n');
  }
  
  rl.question('Enter JWT secret key (or press Enter for default):\n> ', (jwtSecret) => {
    jwtSecret = jwtSecret.trim() || 'your-secret-key-change-this-in-production';
    
    rl.question('Enter server port (or press Enter for 5001):\n> ', (port) => {
      port = port.trim() || '5001';
      
      const envContent = `MONGO_URI=${mongoURI}
JWT_SECRET=${jwtSecret}
PORT=${port}
`;

      if (fs.existsSync(envPath)) {
        rl.question('\n⚠️  .env file already exists. Overwrite? (y/n): ', (answer) => {
          if (answer.toLowerCase() === 'y' || answer.toLowerCase() === 'yes') {
            fs.writeFileSync(envPath, envContent);
            console.log('\n✅ .env file updated!');
            console.log(`   Location: ${envPath}\n`);
          } else {
            console.log('\n❌ Cancelled. .env file not changed.\n');
          }
          rl.close();
        });
      } else {
        fs.writeFileSync(envPath, envContent);
        console.log('\n✅ .env file created!');
        console.log(`   Location: ${envPath}\n`);
        console.log('📝 Next steps:');
        console.log('  1. Test connection: npm start');
        console.log('  2. Create users: node create_test_users.js\n');
        rl.close();
      }
    });
  });
});



