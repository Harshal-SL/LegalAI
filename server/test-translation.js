// Test script for translation feature
require('dotenv').config();
const axios = require('axios');

const API_URL = process.env.API_URL || 'http://localhost:3001';

// Sample analysis result for testing
const sampleResult = {
  summary: "This is a Rental Agreement between the Landlord (Mr. Rajesh Kumar) and Tenant (Ms. Priya Sharma) for a residential property located at Flat No. 301, Green Valley Apartments, Bangalore - 560001. The agreement is valid for 11 months starting from January 1, 2024, with a monthly rent of ₹25,000 and a security deposit of ₹75,000.",
  explanation: `In simple terms, this document is a rental contract that says:

• You (the tenant) are renting an apartment from Mr. Rajesh Kumar
• The rent is ₹25,000 per month, due on the 5th of each month
• You paid ₹75,000 as security deposit (3 months' rent)
• The lease lasts 11 months and can be renewed with mutual agreement
• You can't sublet or make major changes without permission
• Either party can end the agreement with 2 months' written notice
• The landlord is responsible for major repairs; you handle minor maintenance
• Late rent payment may attract a penalty of ₹500 per day`,
  actions: [
    "Keep a signed copy of this agreement safely - it's your proof of tenancy",
    "Set up a reminder to pay rent by the 5th of each month to avoid penalties",
    "Take photos/videos of the property condition before moving in",
    "Note the agreement end date (November 30, 2024) for renewal discussions",
    "If you plan to leave, give written notice at least 2 months in advance",
    "Register this agreement with the local Sub-Registrar office for legal validity"
  ]
};

async function testTranslation(language) {
  try {
    console.log(`\n🌐 Testing translation to ${language}...\n`);
    
    const startTime = Date.now();
    const response = await axios.post(
      `${API_URL}/api/translate`,
      {
        result: sampleResult,
        language: language
      },
      {
        headers: {
          'Content-Type': 'application/json',
        },
        timeout: 30000,
      }
    );

    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    
    console.log(`✅ Translation completed in ${duration} seconds!\n`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`\n📝 Summary (${language}):`);
    console.log(response.data.summary);
    console.log(`\n💡 Explanation (${language}):`);
    console.log(response.data.explanation);
    console.log(`\n✅ Next Steps (${language}):`);
    response.data.actions.forEach((action, index) => {
      console.log(`${index + 1}. ${action}`);
    });
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    
    return true;
  } catch (error) {
    console.error(`❌ Translation to ${language} failed!\n`);
    if (error.response) {
      console.error('Error:', error.response.data);
    } else if (error.request) {
      console.error('No response from server. Is the backend running?');
    } else {
      console.error('Error:', error.message);
    }
    return false;
  }
}

async function runTests() {
  console.log('🧪 BharatLaw AI - Translation Feature Test\n');
  console.log(`📍 API URL: ${API_URL}\n`);

  // Test health check first
  try {
    const healthResponse = await axios.get(`${API_URL}/api/health`);
    console.log('✅ Backend is running:', healthResponse.data.message);
  } catch (error) {
    console.error('❌ Backend server is not running or not accessible.');
    console.error('   Please start it with: cd server && npm run dev\n');
    process.exit(1);
  }

  // Test translations
  const languages = ['Hindi', 'Telugu', 'Tamil', 'Kannada'];
  const results = [];

  for (const lang of languages) {
    const success = await testTranslation(lang);
    results.push({ language: lang, success });
    // Small delay between tests
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  // Summary
  console.log('\n📊 Test Summary:');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  results.forEach(({ language, success }) => {
    console.log(`${success ? '✅' : '❌'} ${language}: ${success ? 'PASSED' : 'FAILED'}`);
  });
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  const allPassed = results.every(r => r.success);
  if (allPassed) {
    console.log('🎉 All translation tests passed!');
    process.exit(0);
  } else {
    console.log('⚠️  Some translation tests failed.');
    process.exit(1);
  }
}

runTests().catch(console.error);

