# Gemini API Key Setup

## ⚠️ Issue Found

The current API key `gen-lang-client-0796893779` is **not a valid Gemini API key**.

## ✅ How to Get a Valid Gemini API Key

### Step 1: Go to Google AI Studio
Visit: https://aistudio.google.com/app/apikey

### Step 2: Sign In
- Sign in with your Google account
- If you don't have an account, create one

### Step 3: Create API Key
1. Click **"Create API Key"** button
2. Select or create a Google Cloud project
3. Copy the generated API key

### Step 4: Update Your Configuration

**Option A: Update .env file**
```bash
cd server
# Edit .env file and replace the API key
GEMINI_API_KEY=AIzaSy...your_actual_key_here
```

**Option B: Set environment variable**
```bash
# Windows PowerShell
$env:GEMINI_API_KEY="AIzaSy...your_actual_key_here"

# Windows CMD
set GEMINI_API_KEY=AIzaSy...your_actual_key_here

# Linux/Mac
export GEMINI_API_KEY=AIzaSy...your_actual_key_here
```

### Step 5: Test the API Key

```bash
cd server
node test-gemini.js
```

You should see:
```
✅ API Test Successful!
Response: Hello, API is working!
```

## 🔑 API Key Format

Valid Gemini API keys:
- Start with `AIza` (for Google AI Studio)
- Are typically 39 characters long
- Example: `AIzaSyAbCdEfGhIjKlMnOpQrStUvWxYz1234567`

## 🚀 After Setting Up

1. Restart the backend server:
   ```bash
   cd server
   npm run dev
   ```

2. Test the application:
   - Upload a document
   - The analysis should work now!

## 📝 Notes

- Keep your API key **secret** - never commit it to version control
- The `.env` file is already in `.gitignore`
- Free tier includes generous usage limits
- Monitor usage at: https://aistudio.google.com/app/apikey

## ❓ Troubleshooting

**"API key not valid" error:**
- Double-check you copied the entire key
- Make sure there are no extra spaces
- Verify the key starts with `AIza`

**"Quota exceeded" error:**
- Check your usage limits
- Wait for quota reset or upgrade plan

**Still having issues?**
- Run `node server/test-gemini.js` to diagnose
- Check backend console logs for detailed errors

