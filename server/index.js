// Load environment variables
require('dotenv').config();

const express = require('express');
const multer = require('multer');
const cors = require('cors');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const fs = require('fs').promises;
const path = require('path');
const FormData = require('form-data');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Configure multer for file uploads
const upload = multer({
  dest: 'uploads/',
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain',
      'image/jpeg',
      'image/png',
      'image/jpg'
    ];
    
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Unsupported file type. Please upload PDF, DOC, DOCX, TXT, or image files.'));
    }
  }
});

// Initialize Gemini AI
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'gen-lang-client-0796893779';

// Validate API key format (Gemini keys typically start with certain patterns)
if (!GEMINI_API_KEY || GEMINI_API_KEY.trim().length === 0) {
  console.error('⚠️  WARNING: GEMINI_API_KEY is not set or is empty');
}

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

// Helper function to extract text from PDF using Gemini
async function extractTextFromPDF(filePath, fileMimeType) {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
    
    // Read file as base64
    const fileData = await fs.readFile(filePath);
    const base64Data = fileData.toString('base64');
    
    // Use the provided MIME type or determine from extension
    let mimeType = fileMimeType || 'application/pdf';
    const ext = path.extname(filePath).toLowerCase();
    if (!fileMimeType) {
      if (ext === '.png') mimeType = 'image/png';
      else if (ext === '.jpg' || ext === '.jpeg') mimeType = 'image/jpeg';
      else if (ext === '.pdf') mimeType = 'application/pdf';
    }
    
    console.log(`Extracting text from ${mimeType} file (${(fileData.length / 1024).toFixed(2)} KB)`);
    
    // Use Gemini to extract text from document
    const prompt = `Extract all text content from this document. Return only the extracted text without any additional commentary or formatting.`;
    
    const result = await model.generateContent([
      {
        inlineData: {
          data: base64Data,
          mimeType: mimeType
        }
      },
      prompt
    ]);
    
    const response = await result.response;
    const extractedText = response.text();
    
    if (!extractedText || extractedText.trim().length === 0) {
      throw new Error('Gemini returned empty text extraction');
    }
    
    console.log(`Successfully extracted ${extractedText.length} characters`);
    return extractedText;
  } catch (error) {
    console.error('Error extracting text:', error);
    console.error('Error details:', {
      message: error.message,
      stack: error.stack,
      name: error.name
    });
    
    // Provide more specific error messages
    if (error.message?.includes('API_KEY')) {
      throw new Error('Invalid Gemini API key. Please check your API key configuration.');
    } else if (error.message?.includes('quota') || error.message?.includes('QUOTA')) {
      throw new Error('Gemini API quota exceeded. Please check your API limits.');
    } else if (error.message?.includes('SAFETY')) {
      throw new Error('Content was blocked by Gemini safety filters.');
    } else {
      throw new Error(`Failed to extract text: ${error.message || 'Unknown error'}`);
    }
  }
}

// Helper function to read text files
async function readTextFile(filePath) {
  try {
    const content = await fs.readFile(filePath, 'utf-8');
    return content;
  } catch (error) {
    console.error('Error reading text file:', error);
    throw new Error('Failed to read text file');
  }
}

// Helper function to analyze document with Gemini
async function analyzeDocument(textContent) {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
    
    const prompt = `You are a legal document analysis assistant. Analyze the following legal document and provide:

1. A concise summary (2-3 sentences) of what this document is about
2. A simplified explanation in everyday language that a non-lawyer can understand. Break down complex legal terms and explain what this document means in simple terms.
3. Actionable next steps - a list of 4-6 specific things the person should do next based on this document.

Format your response as JSON with the following structure:
{
  "summary": "brief summary here",
  "explanation": "simplified explanation here",
  "actions": ["action 1", "action 2", "action 3", ...]
}

Only return the JSON, no additional text.`;

    const result = await model.generateContent([prompt, textContent]);
    const response = await result.response;
    let responseText = response.text();
    
    // Clean up the response - remove markdown code blocks if present
    responseText = responseText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    
    // Parse JSON response
    const analysisResult = JSON.parse(responseText);
    
    return analysisResult;
  } catch (error) {
    console.error('Error analyzing document:', error);
    throw new Error('Failed to analyze document with AI');
  }
}

// Main analysis endpoint
app.post('/api/analyze', upload.single('document'), async (req, res) => {
  let filePath = null;
  
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    filePath = req.file.path;
    const fileType = req.file.mimetype;
    
    console.log(`Processing file: ${req.file.originalname}, Type: ${fileType}`);
    
    let textContent = '';
    
    // Extract text based on file type
    if (fileType === 'text/plain') {
      // Read text file directly
      textContent = await readTextFile(filePath);
    } else if (fileType.startsWith('image/') || fileType === 'application/pdf') {
      // Use Gemini to extract text from images/PDFs
      textContent = await extractTextFromPDF(filePath, fileType);
    } else {
      // For DOC/DOCX, we'd need a library like mammoth or docx
      // For now, return an error or use Gemini if it can handle it
      return res.status(400).json({ 
        error: 'DOC/DOCX files require additional processing. Please convert to PDF or TXT first.' 
      });
    }
    
    if (!textContent || textContent.trim().length === 0) {
      return res.status(400).json({ error: 'Could not extract text from document' });
    }
    
    console.log(`Extracted text length: ${textContent.length} characters`);
    
    // Analyze the document with Gemini
    const analysisResult = await analyzeDocument(textContent);
    
    // Clean up uploaded file
    await fs.unlink(filePath).catch(console.error);
    
    res.json(analysisResult);
    
  } catch (error) {
    // Clean up uploaded file on error
    if (filePath) {
      await fs.unlink(filePath).catch(console.error);
    }
    
    console.error('Analysis error:', error);
    console.error('Error stack:', error.stack);
    
    // Return more detailed error message
    const errorMessage = error.message || 'An error occurred while analyzing the document';
    res.status(500).json({ 
      error: errorMessage,
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

// Translation endpoint
app.post('/api/translate', async (req, res) => {
  try {
    const { result, language } = req.body;
    
    if (!result) {
      return res.status(400).json({ error: 'No analysis result provided' });
    }
    
    if (!language || language === 'English') {
      // Return original if English or no language specified
      return res.json({
        ...result,
        language: 'English'
      });
    }
    
    console.log(`Translating to ${language}...`);
    
    // Language code mapping with proper names
    const languageMap = {
      'Hindi': 'Hindi (हिंदी)',
      'Telugu': 'Telugu (తెలుగు)',
      'Tamil': 'Tamil (தமிழ்)',
      'Kannada': 'Kannada (ಕನ್ನಡ)'
    };
    
    const targetLanguage = languageMap[language] || language;
    
    // Use Gemini Pro for better multilingual quality
    const model = genAI.getGenerativeModel({ 
      model: 'gemini-1.5-pro',
      generationConfig: {
        temperature: 0.4, // Slightly higher for more natural, fluent translations
        topK: 40,
        topP: 0.95,
      }
    });
    
    const translatePrompt = `You are a native ${targetLanguage} speaker and expert legal translator. Translate the following legal document analysis from English to ${targetLanguage}.

CRITICAL REQUIREMENTS FOR FLUENT ${targetLanguage}:
1. Write COMPLETELY in ${targetLanguage} script - NO English words or transliteration
2. Use natural ${targetLanguage} sentence structure and idioms that native speakers use
3. For legal terms, use authentic ${targetLanguage} legal vocabulary (e.g., for Kannada: ಒಪ್ಪಂದ for contract, ಹಕ್ಕುಗಳು for rights, ಕಾನೂನು for legal)
4. Write as if explaining to a ${targetLanguage}-speaking friend - natural, conversational, yet professional
5. Maintain complete meaning - don't lose any information
6. Use proper punctuation marks used in ${targetLanguage}
7. For Kannada specifically: Use authentic ಕನ್ನಡ words, avoid Sanskrit heavy language, use common everyday Kannada

Example of GOOD vs BAD translation to Kannada:
❌ BAD: "Document ಅನ್ನು analyze ಮಾಡಿದ್ದು" (mixing English)
✅ GOOD: "ದಾಖಲೆಯನ್ನು ವಿಶ್ಲೇಷಿಸಲಾಗಿದೆ" (pure Kannada)

CONTENT TO TRANSLATE:

Summary (translate this completely to ${targetLanguage}):
${result.summary}

Explanation (translate this completely to ${targetLanguage}, maintaining all details):
${result.explanation}

Actions (translate each action item completely to ${targetLanguage}):
${result.actions.map((action, i) => `${i + 1}. ${action}`).join('\n')}

TRANSLATION QUALITY CHECKLIST:
- Is EVERY word in ${targetLanguage} script? (NO English words allowed)
- Does it sound natural to a native ${targetLanguage} speaker?
- Are you using common ${targetLanguage} words (not just literal translations)?
- Is the grammar correct for ${targetLanguage}?

OUTPUT FORMAT (return ONLY this JSON):
{
  "summary": "सम्पूर्ण सारांश ${targetLanguage} में - Complete summary in fluent ${targetLanguage}",
  "explanation": "विस्तृत व्याख्या ${targetLanguage} में - Detailed explanation in fluent ${targetLanguage} with natural flow",
  "actions": ["कार्रवाई १ - Action 1 in fluent ${targetLanguage}", "कार्रवाई २ - Action 2 in fluent ${targetLanguage}", "..."]
}

REMEMBER: Write like a native ${targetLanguage} speaker explaining to another native speaker. Make it flow naturally!`;

    const translateResult = await model.generateContent(translatePrompt);
    const translateResponse = await translateResult.response;
    let translatedText = translateResponse.text();
    
    console.log('Raw translation response:', translatedText.substring(0, 200));
    
    // Clean up the response - remove markdown code blocks and any extra text
    translatedText = translatedText
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .replace(/^[^{]*/, '') // Remove any text before the first {
      .replace(/[^}]*$/, '') // Remove any text after the last }
      .trim();
    
    console.log('Cleaned translation response:', translatedText.substring(0, 200));
    
    // Parse JSON response
    let translatedResult;
    try {
      translatedResult = JSON.parse(translatedText);
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      console.error('Failed to parse:', translatedText);
      
      // Try to extract JSON using regex as fallback
      const jsonMatch = translatedText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        translatedResult = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('Failed to parse translation response. Invalid JSON format.');
      }
    }
    
    // Validate the translated result structure
    if (!translatedResult.summary || !translatedResult.explanation || !Array.isArray(translatedResult.actions)) {
      console.error('Invalid translation structure:', translatedResult);
      throw new Error('Translation returned invalid structure. Missing required fields.');
    }
    
    // Ensure actions is an array of strings
    translatedResult.actions = translatedResult.actions.filter(action => 
      typeof action === 'string' && action.trim().length > 0
    );
    
    if (translatedResult.actions.length === 0) {
      console.error('No valid actions found in translation');
      throw new Error('Translation did not return any valid action items.');
    }
    
    res.json({
      ...translatedResult,
      language: language
    });
    
  } catch (error) {
    console.error('Translation error:', error);
    res.status(500).json({ 
      error: error.message || 'Failed to translate the content'
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'BharatLaw AI API is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 BharatLaw AI Backend Server running on port ${PORT}`);
  console.log(`📝 API Key configured: ${GEMINI_API_KEY ? 'Yes' : 'No'}`);
});

// Cleanup function for uploaded files on server shutdown
process.on('SIGTERM', async () => {
  console.log('Cleaning up...');
  try {
    const files = await fs.readdir('uploads/');
    await Promise.all(files.map(file => fs.unlink(path.join('uploads/', file))));
  } catch (error) {
    console.error('Cleanup error:', error);
  }
  process.exit(0);
});

