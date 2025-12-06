# Quick Test Guide - BharatLaw AI

## 🚀 Quick Start Testing

### Step 1: Install Backend Dependencies

Open a terminal in the project root and run:

```bash
cd server
npm install
```

### Step 2: Setup Backend Environment

```bash
npm run setup
```

This creates:
- `uploads/` directory
- `.env` file with Gemini API key

### Step 3: Start Backend Server

Keep this terminal open:

```bash
npm run dev
```

You should see:
```
🚀 BharatLaw AI Backend Server running on port 3001
📝 API Key configured: Yes
```

### Step 4: Start Frontend (New Terminal)

Open a **new terminal** in the project root:

```bash
npm install  # If not already done
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms
  ➜  Local:   http://localhost:8080/
```

### Step 5: Test the Workflow

1. **Open Browser**: Go to http://localhost:8080

2. **Upload Document**: 
   - Click "Drag & drop your document" or browse
   - Select a legal document (PDF, image, or text file)
   - Example: Use the Certificate of Incorporation image you have

3. **Analyze**: Click "Analyze Document" button

4. **Wait**: Processing takes 5-15 seconds

5. **View Results**: You should see:
   - **Summary**: Brief overview
   - **Simplified Explanation**: Easy-to-understand breakdown
   - **Next Steps**: Actionable items

## 🧪 Test with API Script (Optional)

To test the backend directly:

```bash
cd server
node test-api.js
```

To test with a specific file:
```bash
node test-api.js ../path/to/document.pdf
```

## ✅ Expected Results

When you upload the Certificate of Incorporation, you should get:

- **Summary**: About the company incorporation
- **Explanation**: What the certificate means in simple terms
- **Actions**: Steps like:
  - Keep this certificate safe
  - Verify details on MCA website
  - Use CIN for official filings
  - etc.

## 🐛 Troubleshooting

### Backend won't start
- Check if port 3001 is free
- Verify `.env` exists in `server/` folder
- Check Node.js is installed: `node --version`

### Frontend can't connect
- Make sure backend is running first
- Check browser console (F12) for errors
- Verify both servers are on correct ports

### File upload fails
- Check file size (< 10MB)
- Verify file type (PDF, JPG, PNG, TXT)
- Check backend terminal for error messages

### Gemini API errors
- Verify API key in `server/.env`
- Check internet connection
- Check API quota in Google Cloud Console

## 📋 Test Checklist

- [ ] Backend dependencies installed
- [ ] Backend setup completed (`npm run setup`)
- [ ] Backend server running (port 3001)
- [ ] Frontend dependencies installed
- [ ] Frontend server running (port 8080)
- [ ] Can access http://localhost:8080
- [ ] Can upload a document
- [ ] Analysis completes successfully
- [ ] Results display correctly

## 🎯 Success!

If you see the analysis results page with summary, explanation, and actions, the workflow is working! 🎉


