# Birthday Tracker

A beautiful React application for tracking birthdays with a modern, responsive UI.

## Features

- 🎉 Today's birthdays highlighted with confetti
- 📅 Upcoming birthdays countdown (next 30 days)
- 🔒 Admin panel for managing birthday data
- ➕ Add birthdays singularly or in bulk
- 🔄 Centralized data storage (syncs across all users)
- 🚫 Duplicate detection and handling
- 📱 Fully responsive design
- 🎨 Beautiful gradient UI with animations

## Quick Start

### Development

1. Install dependencies:
```bash
npm install
```

2. (Optional) Set your custom site name by creating a `.env` file:
```env
VITE_SITE_NAME=Your Custom Site Name
```

3. Run the development server:
```bash
npm run dev
```

### Build

```bash
npm run build
```

## Deployment

This app is ready to deploy to **Vercel** with custom site name support!

### Quick Deploy

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and import your repository
3. Add environment variable: `VITE_SITE_NAME` = Your desired site name
4. Deploy!

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions including custom domain setup.

## Configuration

Set the `VITE_SITE_NAME` environment variable to customize the site name displayed in the app header and browser title.

## Admin Access

To access the admin panel for managing birthdays:
- Click on "sentinel360" in the footer
- Sign in with the admin email and password set up in Firebase Authentication
- Only that account can change the birthdays list (enforced by `database.rules.json`)

## Admin Features

The admin panel supports:
- **Single Entry**: Add birthdays one at a time with a form
- **Bulk Upload**: Upload a text file or paste multiple birthdays at once
- **Duplicate Handling**: Automatically detects and skips duplicate entries
- **Centralized Sync**: All changes sync across all users (requires database setup for production)

## Database Setup for Production

**Important**: For production deployment, you need to set up a database for centralized data storage. The app uses localStorage as a fallback for local development, but for production, use a database (Supabase, MongoDB Atlas, etc.).

See [DATABASE_SETUP.md](./DATABASE_SETUP.md) for detailed instructions.
