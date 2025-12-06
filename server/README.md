# BharatLaw AI Backend Server

Backend server for BharatLaw AI that handles document upload, OCR, and AI-powered analysis using Google Gemini.

## Features

- 📄 Document upload (PDF, images, TXT)
- 🔍 Text extraction using Gemini AI
- 🤖 Legal document analysis using Gemini LLM
- 🚀 Fast processing with error handling
- 🔒 File size validation and security

## Setup Instructions

### 1. Install Dependencies

```bash
cd server
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the `server` directory:

```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3001
```

**⚠️ Important:** You need a valid Gemini API key from Google AI Studio:
1. Visit: https://aistudio.google.com/app/apikey
2. Create an API key
3. Replace `your_gemini_api_key_here` with your actual key

See [API_KEY_SETUP.md](../API_KEY_SETUP.md) for detailed instructions.

### 3. Create Uploads Directory

```bash
mkdir uploads
```

### 4. Start the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start on `http://localhost:3001` (or the port specified in `.env`).

## API Endpoints

### POST `/api/analyze`

Upload and analyze a legal document.

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Body: Form data with `document` field containing the file

**Supported file types:**
- PDF (`application/pdf`)
- Images (`image/jpeg`, `image/png`, `image/jpg`)
- Text files (`text/plain`)

**Response:**
```json
{
  "summary": "Brief summary of the document",
  "explanation": "Simplified explanation in everyday language",
  "actions": [
    "Action item 1",
    "Action item 2",
    ...
  ]
}
```

**Error Response:**
```json
{
  "error": "Error message"
}
```

### GET `/api/health`

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "message": "BharatLaw AI API is running"
}
```

## How It Works

1. **File Upload**: Client uploads document via multipart/form-data
2. **Text Extraction**: 
   - For text files: Directly reads the file
   - For PDFs/Images: Uses Gemini AI to extract text
3. **Analysis**: Sends extracted text to Gemini with a specialized prompt for legal document analysis
4. **Response**: Returns structured JSON with summary, explanation, and actionable steps

## Technology Stack

- **Express.js**: Web framework
- **Multer**: File upload handling
- **Google Gemini AI**: Document analysis and text extraction
- **CORS**: Cross-origin resource sharing

## File Size Limits

- Maximum file size: 10MB
- Files are automatically cleaned up after processing

## Error Handling

The server handles:
- Invalid file types
- File size exceeded
- Text extraction failures
- AI analysis errors
- Network timeouts

## Development

The server uses `nodemon` for development, which automatically restarts on file changes.

## Security Notes

⚠️ **Important**: 
- Never commit `.env` file with API keys
- Keep API keys secure
- The server validates file types and sizes
- Files are deleted after processing

## Troubleshooting

**Port already in use:**
- Change the `PORT` in `.env` file
- Or kill the process using the port

**Gemini API errors:**
- Verify your API key is correct
- Check your API quota/limits
- Ensure internet connection

**File upload fails:**
- Check file size (must be < 10MB)
- Verify file type is supported
- Ensure `uploads/` directory exists and is writable


