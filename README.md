# BharatLaw AI - Legal Document Simplification

BharatLaw AI helps users understand legal documents by simplifying complex legal text into everyday language using Google Gemini AI.

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- **Gemini API Key** from [Google AI Studio](https://aistudio.google.com/app/apikey)

### Setup

1. **Install frontend dependencies:**
```bash
npm install
```

2. **Setup backend server:**
```bash
cd server
npm install
npm run setup  # Creates .env and uploads directory
```

3. **Configure Gemini API Key:**
   - Get your API key from: https://aistudio.google.com/app/apikey
   - Edit `server/.env` and replace the API key with your actual key
   - See [API_KEY_SETUP.md](./API_KEY_SETUP.md) for detailed instructions

4. **Test API Key (optional):**
```bash
cd server
node test-gemini.js
```

3. **Start the application:**

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

4. **Access the app:**
- Frontend: http://localhost:8080
- Backend API: http://localhost:3001

## 📋 Features

- 📄 Upload legal documents (PDF, images, TXT)
- 🔍 Automatic text extraction using Gemini AI
- 🤖 AI-powered document analysis
- 📝 Simplified explanations in everyday language
- ✅ Actionable next steps
- 🌐 Multi-language support (UI ready)

## 🏗️ Architecture

- **Frontend**: React + TypeScript + Vite + shadcn/ui
- **Backend**: Express.js + Google Gemini AI
- **AI Model**: Gemini 1.5 Flash

## 📖 Documentation

- [Setup Guide](./SETUP.md) - Detailed setup instructions
- [Backend README](./server/README.md) - Backend API documentation
- [Codebase Analysis](./CODEBASE_ANALYSIS.md) - Technical analysis

## 🔧 Technology Stack

### Frontend
- React 18.3
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui components
- React Router

### Backend
- Express.js
- Google Gemini AI
- Multer (file uploads)
- CORS

## 📝 Workflow

1. User uploads document → Frontend sends to backend
2. Backend extracts text → Using Gemini AI
3. Gemini analyzes document → Generates summary, explanation, actions
4. Results displayed → User-friendly format

## 🔒 Security

- File type validation
- File size limits (10MB)
- API keys stored in environment variables
- Automatic file cleanup after processing

## 📄 Supported File Types

- ✅ PDF (`.pdf`)
- ✅ Images (`.jpg`, `.jpeg`, `.png`)
- ✅ Text files (`.txt`)
- ⚠️ DOC/DOCX (requires conversion to PDF)

## 🐛 Troubleshooting

See [SETUP.md](./SETUP.md) for detailed troubleshooting guide.

## 📚 Project Structure

```
legal-doc/
├── src/              # Frontend React app
├── server/           # Backend Express server
├── public/           # Static assets
└── SETUP.md          # Setup instructions
```

## 🎯 Next Steps

- [ ] Add Supabase authentication
- [ ] Implement document history
- [ ] Add real translation service
- [ ] Enhanced OCR with Google Vision API
- [ ] Add testing suite

## 📄 License

ISC
