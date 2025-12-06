# BharatLaw AI - Setup Guide

Complete setup instructions for running BharatLaw AI with real Gemini AI integration.

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Gemini API Key (provided: `gen-lang-client-0796893779`)

## Quick Start

### 1. Install Frontend Dependencies

```bash
npm install
```

### 2. Setup Backend Server

```bash
# Navigate to server directory
cd server

# Install backend dependencies
npm install

# Create uploads directory
mkdir uploads

# Create .env file
echo "GEMINI_API_KEY=gen-lang-client-0796893779" > .env
echo "PORT=3001" >> .env

# Go back to root
cd ..
```

### 3. Configure Frontend Environment (Optional)

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:3001
```

If you don't create this file, it will default to `http://localhost:3001`.

### 4. Start the Application

**Terminal 1 - Start Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Start Frontend:**
```bash
npm run dev
```

### 5. Access the Application

- Frontend: http://localhost:8080
- Backend API: http://localhost:3001

## Workflow

1. **User uploads document** → Frontend sends file to backend
2. **Backend processes document** → Extracts text using Gemini
3. **Gemini analyzes document** → Generates summary, explanation, and actions
4. **Results displayed** → Frontend shows analysis results

## Supported File Types

- ✅ PDF files (`.pdf`)
- ✅ Image files (`.jpg`, `.jpeg`, `.png`)
- ✅ Text files (`.txt`)
- ⚠️ DOC/DOCX files (requires conversion to PDF first)

## File Size Limits

- Maximum file size: **10MB**

## Testing the Application

1. Open http://localhost:8080
2. Click "Drag & drop your document" or browse for a file
3. Select a legal document (PDF, image, or text file)
4. Click "Analyze Document"
5. Wait for analysis (typically 5-15 seconds)
6. View results with summary, explanation, and next steps

## Troubleshooting

### Backend won't start

**Error: Port 3001 already in use**
```bash
# Change port in server/.env
PORT=3002
```

**Error: Cannot find module**
```bash
cd server
npm install
```

### Frontend can't connect to backend

1. Verify backend is running on port 3001
2. Check `VITE_API_URL` in frontend `.env` matches backend port
3. Check CORS settings in backend (should allow localhost:8080)

### Gemini API errors

1. Verify API key is correct in `server/.env`
2. Check API quota/limits in Google Cloud Console
3. Ensure internet connection is active

### File upload fails

1. Check file size (< 10MB)
2. Verify file type is supported
3. Ensure `server/uploads/` directory exists
4. Check backend logs for specific error

## Project Structure

```
legal-doc/
├── src/                    # Frontend React app
│   ├── components/         # UI components
│   ├── pages/             # Page components
│   └── services/          # API service
├── server/                 # Backend Express server
│   ├── index.js           # Main server file
│   ├── package.json       # Backend dependencies
│   └── uploads/           # Temporary file storage
└── package.json           # Frontend dependencies
```

## Production Deployment

### Backend

1. Set environment variables on hosting platform
2. Ensure `uploads/` directory is writable
3. Set up process manager (PM2, etc.)
4. Configure reverse proxy (nginx, etc.)

### Frontend

1. Build for production: `npm run build`
2. Deploy `dist/` folder to static hosting
3. Update `VITE_API_URL` to production backend URL

## Security Notes

⚠️ **Never commit API keys to version control**

- Keep `.env` files in `.gitignore`
- Use environment variables in production
- Rotate API keys if exposed

## Next Steps

- [ ] Add Google Vision API for enhanced OCR
- [ ] Implement Supabase authentication
- [ ] Add document history/storage
- [ ] Implement real translation service
- [ ] Add error boundaries
- [ ] Add unit tests

## Support

For issues or questions, check:
- Backend logs: `server/` directory
- Frontend console: Browser DevTools
- API health: http://localhost:3001/api/health


