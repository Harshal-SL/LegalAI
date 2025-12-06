# Testing the BharatLaw AI Workflow

## Prerequisites Check

Before testing, ensure you have:

1. ✅ Node.js installed (v18+)
2. ✅ All dependencies installed
3. ✅ Backend server can start
4. ✅ Frontend can connect to backend

## Step-by-Step Testing Guide

### Step 1: Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
```

### Step 2: Setup Backend

```bash
cd server
npm run setup  # Creates .env and uploads directory
```

This will:
- Create `uploads/` directory
- Create `.env` file with Gemini API key

### Step 3: Start Backend Server

```bash
cd server
npm run dev
```

You should see:
```
🚀 BharatLaw AI Backend Server running on port 3001
📝 API Key configured: Yes
```

### Step 4: Test Backend API (Optional)

In a new terminal:

```bash
cd server
node test-api.js
```

This will test the health endpoint. To test with a file:
```bash
node test-api.js ../path/to/your/document.pdf
```

### Step 5: Start Frontend

In a new terminal (keep backend running):

```bash
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:8080/
```

### Step 6: Test in Browser

1. Open http://localhost:8080
2. You should see the BharatLaw AI homepage
3. Click "Drag & drop your document" or browse for a file
4. Select a legal document (PDF, image, or text file)
5. Click "Analyze Document"
6. Wait for analysis (5-15 seconds typically)
7. View results on the results page

## Expected Workflow

```
1. User selects file
   ↓
2. Frontend shows loading spinner
   ↓
3. File sent to backend API
   ↓
4. Backend extracts text (Gemini)
   ↓
5. Backend analyzes document (Gemini)
   ↓
6. Results returned to frontend
   ↓
7. Results page displays:
   - Summary
   - Simplified Explanation
   - Next Steps
```

## Testing with Sample Documents

### Test Case 1: PDF Document
- Upload a PDF legal document
- Should extract text and analyze
- Should show summary, explanation, and actions

### Test Case 2: Image Document
- Upload a JPG/PNG image of a legal document
- Should extract text using OCR (Gemini)
- Should analyze and display results

### Test Case 3: Text File
- Upload a .txt file with legal content
- Should read directly and analyze
- Should display results

## Troubleshooting

### Backend won't start
- Check if port 3001 is available
- Verify `.env` file exists in `server/` directory
- Check Node.js version: `node --version` (should be v18+)

### Frontend can't connect
- Verify backend is running on port 3001
- Check browser console for errors
- Verify `VITE_API_URL` in frontend (defaults to localhost:3001)

### File upload fails
- Check file size (< 10MB)
- Verify file type is supported
- Check backend logs for errors
- Ensure `server/uploads/` directory exists

### Gemini API errors
- Verify API key in `server/.env`
- Check API quota/limits
- Verify internet connection

## Quick Test Commands

```bash
# Test backend health
curl http://localhost:3001/api/health

# Test with a file (using curl)
curl -X POST http://localhost:3001/api/analyze \
  -F "document=@path/to/file.pdf"

# Check backend logs
# Look at the terminal where backend is running
```

## Success Indicators

✅ Backend starts without errors
✅ Frontend loads at localhost:8080
✅ File upload works
✅ Analysis completes successfully
✅ Results display correctly
✅ No console errors in browser
✅ No errors in backend logs

## Next Steps After Testing

Once testing is successful:
1. ✅ Workflow is functional
2. Ready for production deployment
3. Can add additional features (Supabase, translations, etc.)


