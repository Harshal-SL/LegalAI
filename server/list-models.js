// List available Gemini models
require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'AIzaSyDlaL389gWeoRgmPY9Msq9nctO0xGq0Jmg';

async function listModels() {
  try {
    console.log('🔍 Listing available Gemini models...\n');
    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    
    // Try to list models
    const models = await genAI.listModels();
    console.log('✅ Available models:\n');
    
    for await (const model of models) {
      console.log(`  - ${model.name}`);
      if (model.supportedGenerationMethods) {
        console.log(`    Methods: ${model.supportedGenerationMethods.join(', ')}`);
      }
    }
  } catch (error) {
    console.error('❌ Error listing models:', error.message);
    console.error('\nTrying common model names...\n');
    
    // Try common model names
    const commonModels = [
      'gemini-pro',
      'gemini-1.5-pro',
      'gemini-1.5-flash',
      'gemini-1.0-pro',
      'gemini-1.0-pro-latest'
    ];
    
    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    
    for (const modelName of commonModels) {
      try {
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent('test');
        const response = await result.response;
        console.log(`✅ ${modelName} - WORKS!`);
      } catch (err) {
        console.log(`❌ ${modelName} - ${err.message.split('\n')[0]}`);
      }
    }
  }
}

listModels();

