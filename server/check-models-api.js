// Check available models via REST API
require('dotenv').config();
const axios = require('axios');

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'AIzaSyDlaL389gWeoRgmPY9Msq9nctO0xGq0Jmg';

async function checkModels() {
  try {
    console.log('🔍 Checking available models via REST API...\n');
    
    // Try v1beta endpoint
    const response = await axios.get(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${GEMINI_API_KEY}`,
      { timeout: 10000 }
    );
    
    if (response.data && response.data.models) {
      console.log('✅ Available models:\n');
      const models = response.data.models.filter(m => 
        m.supportedGenerationMethods && 
        m.supportedGenerationMethods.includes('generateContent')
      );
      
      models.forEach(model => {
        console.log(`  ✓ ${model.name}`);
        console.log(`    Display Name: ${model.displayName || 'N/A'}`);
        console.log(`    Methods: ${model.supportedGenerationMethods?.join(', ') || 'N/A'}\n`);
      });
      
      if (models.length > 0) {
        console.log(`\n💡 Try using: ${models[0].name}`);
        return models[0].name;
      }
    }
  } catch (error) {
    console.error('❌ Error checking models:', error.message);
    
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', JSON.stringify(error.response.data, null, 2));
    }
    
    // Try v1 endpoint
    try {
      console.log('\n🔄 Trying v1 endpoint...\n');
      const response = await axios.get(
        `https://generativelanguage.googleapis.com/v1/models?key=${GEMINI_API_KEY}`,
        { timeout: 10000 }
      );
      
      if (response.data && response.data.models) {
        console.log('✅ Available models (v1):\n');
        response.data.models.forEach(model => {
          console.log(`  ✓ ${model.name}`);
        });
      }
    } catch (v1Error) {
      console.error('❌ v1 endpoint also failed:', v1Error.message);
    }
  }
}

checkModels();

