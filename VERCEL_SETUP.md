# Vercel Environment Variables Setup Guide

## Problem: "Groq API key not configured" error on Vercel

Follow these EXACT steps:

### 1. Get Your API Key
First, copy your GROQ_API_KEY from your local .env file
(It should start with "gsk_" or similar)

### 2. Go to Vercel Dashboard
- Visit: https://vercel.com/dashboard
- Click on your "CareerCraft-AI" project

### 3. Open Settings
- Click "Settings" tab at the top
- Click "Environment Variables" in the left sidebar

### 4. Add Environment Variable
Click "Add New" button and enter:

**Key:** GROQ_API_KEY
**Value:** [paste your full API key here - no quotes, no spaces]

**Environments:** Check ALL three boxes:
- ✓ Production
- ✓ Preview  
- ✓ Development

Click "Save"

### 5. IMPORTANT: Redeploy
After adding the variable, you MUST redeploy:

**Option A - Force Redeploy:**
- Go to "Deployments" tab
- Find the latest deployment
- Click three dots (...) on the right
- Click "Redeploy"
- Select "Use existing Build Cache" → Click "Redeploy"

**Option B - Push a small change:**
- Make any small change to your code
- Commit and push to GitHub
- Vercel will auto-deploy

### 6. Wait & Test
- Wait 2-3 minutes for deployment to complete
- Visit: https://your-app.vercel.app/api/health
- Check if groqApiKey shows "configured"

### 7. Verify App Works
- Go to your main app
- Try uploading a resume
- Should work without "API key not configured" error

## Common Mistakes to Avoid:
- ❌ Don't add quotes around the API key value
- ❌ Don't forget to check "Production" environment
- ❌ Don't skip the redeploy step
- ❌ Variable name must be EXACTLY: GROQ_API_KEY (all caps)

## Still Not Working?
1. Check health endpoint: /api/health
2. Check Vercel deployment logs for errors
3. Verify API key is valid (test it locally first)
