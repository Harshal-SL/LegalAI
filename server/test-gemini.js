// Test script to verify Gemini API key and connection
require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'gen-lang-client-0796893779';

console.log('🔍 Testing Gemini API Configuration\n');
console.log(`API Key: ${GEMINI_API_KEY.substring(0, 10)}...${GEMINI_API_KEY.substring(GEMINI_API_KEY.length - 5)}`);
console.log(`API Key Length: ${GEMINI_API_KEY.length} characters\n`);

async function testGeminiAPI() {
  try {
    console.log('⏳ Initializing Gemini AI...');
    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
    
    console.log('⏳ Testing API with simple text prompt...');
    const result = await model.generateContent('Say "Hello, API is working!" in one sentence.');
    const response = await result.response;
    const text = response.text();
    
    console.log('✅ API Test Successful!');
    console.log(`Response: ${text}\n`);
    return true;
  } catch (error) {
    console.error('❌ API Test Failed!\n');
    console.error('Error Details:');
    console.error(`  Message: ${error.message}`);
    console.error(`  Name: ${error.name}`);
    
    if (error.message?.includes('API_KEY') || error.message?.includes('API key')) {
      console.error('\n⚠️  Issue: Invalid API Key');
      console.error('   The API key format appears to be incorrect.');
      console.error('   Gemini API keys typically:');
      console.error('   - Start with "AIza" (for Google AI Studio)');
      console.error('   - Are 39 characters long');
      console.error('\n   To get a valid API key:');
      console.error('   1. Go to https://aistudio.google.com/app/apikey');
      console.error('   2. Create a new API key');
      console.error('   3. Update server/.env with: GEMINI_API_KEY=your_key_here');
    } else if (error.message?.includes('quota') || error.message?.includes('QUOTA')) {
      console.error('\n⚠️  Issue: API Quota Exceeded');
      console.error('   Your API quota has been exceeded.');
      console.error('   Check your usage at: https://aistudio.google.com/app/apikey');
    } else if (error.message?.includes('SAFETY')) {
      console.error('\n⚠️  Issue: Safety Filter');
      console.error('   Content was blocked by safety filters.');
    } else {
      console.error('\n⚠️  Issue: Unknown Error');
      console.error('   Full error:', error);
    }
    
    return false;
  }
}

testGeminiAPI().then(success => {
  if (success) {
    console.log('✅ Gemini API is properly configured!');
    process.exit(0);
  } else {
    console.log('\n❌ Please fix the API key issue before using the application.');
    process.exit(1);
  }
});

