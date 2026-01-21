# Database Setup Guide

The Birthday Tracker app requires a database for centralized data storage in production. This guide shows you how to set up a database.

## Why a Database is Needed

Vercel serverless functions don't have persistent file storage. Without a database:
- Data won't persist across deployments
- All users won't see the same data
- Admin updates won't sync across all instances

## Recommended Solutions

### Option 1: Supabase (Recommended - Free Tier Available)

**Supabase** is a Firebase alternative that provides a PostgreSQL database with a REST API.

#### Setup Steps:

1. **Create a Supabase Account**
   - Go to [supabase.com](https://supabase.com)
   - Sign up for free
   - Create a new project

2. **Create the Database Table**
   - In your Supabase dashboard, go to **SQL Editor**
   - Run this SQL to create the birthdays table:
   ```sql
   CREATE TABLE birthdays (
     id BIGSERIAL PRIMARY KEY,
     name TEXT NOT NULL,
     month INTEGER NOT NULL CHECK (month >= 1 AND month <= 12),
     day INTEGER NOT NULL CHECK (day >= 1 AND day <= 31),
     created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
     UNIQUE(name, month, day)
   );

   CREATE INDEX idx_birthdays_month_day ON birthdays(month, day);
   ```

3. **Get Your API Credentials**
   - Go to **Settings** → **API**
   - Copy your **Project URL** and **anon/public key**

4. **Install Supabase Client**
   ```bash
   npm install @supabase/supabase-js
   ```

5. **Update API Route**
   - Replace the in-memory storage in `api/birthdays.js` with Supabase calls
   - See example code below

6. **Add Environment Variables in Vercel**
   - `SUPABASE_URL` = Your Supabase project URL
   - `SUPABASE_ANON_KEY` = Your Supabase anon key

#### Example Supabase Integration:

```javascript
// In api/birthdays.js
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

// Read birthdays
async function readBirthdays() {
  const { data, error } = await supabase
    .from('birthdays')
    .select('name, month, day')
    .order('month', { ascending: true })
    .order('day', { ascending: true });
  
  if (error) {
    console.error('Error reading birthdays:', error);
    return [];
  }
  return data || [];
}

// Write birthdays
async function writeBirthdays(birthdays) {
  // First, clear existing birthdays (optional - or merge)
  const { error: deleteError } = await supabase
    .from('birthdays')
    .delete()
    .neq('id', 0); // Delete all (better: use upsert)
  
  if (deleteError) {
    console.error('Error deleting birthdays:', deleteError);
  }
  
  // Insert new birthdays
  const { error: insertError } = await supabase
    .from('birthdays')
    .insert(birthdays);
  
  if (insertError) {
    console.error('Error inserting birthdays:', insertError);
    return false;
  }
  
  return true;
}
```

### Option 2: MongoDB Atlas (Free Tier Available)

**MongoDB Atlas** provides a cloud MongoDB database.

#### Setup Steps:

1. **Create a MongoDB Atlas Account**
   - Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
   - Sign up for free
   - Create a new cluster

2. **Create Database and Collection**
   - Database name: `birthdaytracker`
   - Collection name: `birthdays`

3. **Get Connection String**
   - Go to **Database Access** → Create database user
   - Go to **Network Access** → Add IP (or 0.0.0.0/0 for all)
   - Go to **Database** → Connect → Get connection string

4. **Install MongoDB Driver**
   ```bash
   npm install mongodb
   ```

5. **Update API Route** to use MongoDB (similar pattern to Supabase)

6. **Add Environment Variable in Vercel**
   - `MONGODB_URI` = Your MongoDB connection string

### Option 3: Vercel KV (Redis - Paid)

**Vercel KV** is Vercel's managed Redis service.

#### Setup Steps:

1. **Enable Vercel KV**
   - In your Vercel dashboard, go to **Storage** → **KV**
   - Create a new database

2. **Install Vercel KV**
   ```bash
   npm install @vercel/kv
   ```

3. **Update API Route** to use Vercel KV

4. **KV is automatically available** - no extra environment variables needed

## Testing Locally

For local development, you can:
1. Use the localStorage fallback (works in browser)
2. Set up a local Supabase instance
3. Use MongoDB locally with Docker

## Migration from localStorage

If you have existing birthday data in localStorage, you can export it and import it into your database using the admin panel's bulk upload feature.

## Next Steps

After setting up your database:
1. Update `api/birthdays.js` to use your chosen database
2. Test the API endpoints locally
3. Deploy to Vercel
4. Verify that data persists and syncs across all users

## Need Help?

- **Supabase Docs**: https://supabase.com/docs
- **MongoDB Atlas Docs**: https://docs.atlas.mongodb.com
- **Vercel KV Docs**: https://vercel.com/docs/storage/vercel-kv
