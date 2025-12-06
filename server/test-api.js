// Simple test script to verify the API is working
const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
const path = require('path');

const API_URL = process.env.API_URL || 'http://localhost:3001';

async function testHealthCheck() {
  try {
    console.log('🏥 Testing health check endpoint...');
    const response = await axios.get(`${API_URL}/api/health`);
    console.log('✅ Health check passed:', response.data);
    return true;
  } catch (error) {
    console.error('❌ Health check failed:', error.message);
    return false;
  }
}

async function testFileUpload(filePath) {
  try {
    if (!fs.existsSync(filePath)) {
      console.error(`❌ File not found: ${filePath}`);
      return false;
    }

    console.log(`\n📄 Testing file upload with: ${path.basename(filePath)}`);
    
    const formData = new FormData();
    formData.append('document', fs.createReadStream(filePath));

    console.log('⏳ Sending request to backend...');
    const startTime = Date.now();
    
    const response = await axios.post(`${API_URL}/api/analyze`, formData, {
      headers: formData.getHeaders(),
      timeout: 120000, // 2 minutes timeout
    });

    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    
    console.log(`\n✅ Analysis completed in ${duration} seconds!\n`);
    console.log('📊 Results:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('\n📝 Summary:');
    console.log(response.data.summary);
    console.log('\n💡 Explanation:');
    console.log(response.data.explanation);
    console.log('\n✅ Next Steps:');
    response.data.actions.forEach((action, index) => {
      console.log(`${index + 1}. ${action}`);
    });
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    
    return true;
  } catch (error) {
    if (error.response) {
      console.error('❌ API Error:', error.response.data);
    } else if (error.request) {
      console.error('❌ No response from server. Is the backend running?');
      console.error('   Start it with: cd server && npm run dev');
    } else {
      console.error('❌ Error:', error.message);
    }
    return false;
  }
}

async function runTests() {
  console.log('🧪 BharatLaw AI - API Test Suite\n');
  console.log(`📍 API URL: ${API_URL}\n`);

  // Test 1: Health check
  const healthOk = await testHealthCheck();
  if (!healthOk) {
    console.log('\n⚠️  Backend server is not running or not accessible.');
    console.log('   Please start it with: cd server && npm run dev\n');
    process.exit(1);
  }

  // Test 2: File upload (if file path provided)
  const filePath = process.argv[2];
  if (filePath) {
    await testFileUpload(filePath);
  } else {
    console.log('\n💡 To test file upload, provide a file path:');
    console.log('   node test-api.js <path-to-document>\n');
    console.log('   Example: node test-api.js ../test-document.pdf\n');
  }
}

runTests().catch(console.error);


