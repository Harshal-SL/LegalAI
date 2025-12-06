const fs = require('fs');
const path = require('path');

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
  console.log('✅ Created uploads directory');
} else {
  console.log('✅ Uploads directory already exists');
}

// Check if .env exists
const envPath = path.join(__dirname, '.env');
if (!fs.existsSync(envPath)) {
  const envContent = `GEMINI_API_KEY=gen-lang-client-0796893779
PORT=3001
`;
  fs.writeFileSync(envPath, envContent);
  console.log('✅ Created .env file with default values');
} else {
  console.log('✅ .env file already exists');
}

console.log('\n🎉 Setup complete! You can now run:');
console.log('   npm start    (production)');
console.log('   npm run dev  (development with auto-reload)\n');


