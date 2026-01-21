# Deployment Guide

This guide will help you deploy your Birthday Tracker app to Vercel with a custom site name.

## Prerequisites

1. A GitHub account (to host your code)
2. A Vercel account (free tier is sufficient) - Sign up at [vercel.com](https://vercel.com)

## Step 1: Push Your Code to GitHub

1. Create a new repository on GitHub (if you haven't already)
2. Push your code to GitHub:

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo-url>
git push -u origin main
```

## Step 2: Deploy to Vercel

### Important: Database Setup Required

**For production deployment, you need to set up a database** because Vercel serverless functions don't have persistent file storage. The app currently uses localStorage as a fallback, but for centralized data that syncs across all users, you need a database.

**Recommended Options:**
- **Supabase** (Free tier available) - Easy setup
- **MongoDB Atlas** (Free tier available)
- **Vercel KV** (Redis-based, paid)

See [DATABASE_SETUP.md](./DATABASE_SETUP.md) for detailed instructions on setting up a database.

### Option A: Deploy via Vercel Dashboard (Recommended)

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"Add New Project"**
3. Import your GitHub repository
4. Configure your project:
   - **Framework Preset**: Vite (should be auto-detected)
   - **Root Directory**: `./` (leave as default)
   - **Build Command**: `npm run build` (should be auto-filled)
   - **Output Directory**: `dist` (should be auto-filled)

5. **Set Environment Variables**:
   - Click on **"Environment Variables"**
   - Add a new variable:
     - **Name**: `VITE_SITE_NAME`
     - **Value**: Your custom site name (e.g., "Love Inc Birthdays", "My Birthday Tracker", etc.)
     - **Environment**: Select all (Production, Preview, Development)
   - **Optional**: `VITE_API_URL` - If you need to point to a different API endpoint

6. Click **"Deploy"**

**Note**: After deployment, the API routes at `/api/birthdays` will use in-memory storage (not persistent). For production, you must integrate a database. See DATABASE_SETUP.md for details.

### Option B: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. Set environment variable:
```bash
vercel env add VITE_SITE_NAME production
# Enter your custom site name when prompted
```

## Step 3: Choose Your Site Name/Domain

Vercel provides a free domain automatically (e.g., `your-project.vercel.app`). You can customize it:

1. Go to your project dashboard on Vercel
2. Click on **"Settings"** → **"Domains"**
3. You can:
   - **Use the default Vercel domain**: Already configured automatically
   - **Add a custom domain**: Click "Add" and follow the instructions to connect your own domain name
   - **Change the Vercel project name**: This will change the default domain

## Step 4: Update Site Name

To change the displayed site name:

1. Go to your Vercel project dashboard
2. Navigate to **Settings** → **Environment Variables**
3. Update the `VITE_SITE_NAME` variable with your new name
4. Redeploy your project (or it will auto-redeploy on next git push)

## Local Development with Custom Site Name

Create a `.env` file in the root directory:

```env
VITE_SITE_NAME=Your Custom Site Name Here
```

Then run:
```bash
npm run dev
```

## Custom Domain Setup

If you want to use your own domain:

1. In Vercel dashboard, go to **Settings** → **Domains**
2. Click **"Add"**
3. Enter your domain name
4. Follow the DNS configuration instructions provided by Vercel
5. Once DNS is configured, Vercel will automatically issue SSL certificates

## Troubleshooting

- **Site name not updating**: Make sure you've set the `VITE_SITE_NAME` environment variable and redeployed
- **Build errors**: Check that all dependencies are listed in `package.json`
- **Domain not working**: Ensure DNS settings are correctly configured (can take up to 48 hours to propagate)

## Automatic Deployments

Vercel automatically deploys:
- Every push to your main branch → Production
- Every pull request → Preview deployment

Your site will update automatically whenever you push code changes!
