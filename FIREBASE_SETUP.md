# Firebase Setup Instructions

## Error: `auth/invalid-api-key`

This error occurs because Firebase environment variables are not configured. Follow these steps to fix it:

## Step 1: Get Your Firebase Configuration

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project (or create a new one)
3. Click the gear icon ⚙️ next to "Project Overview"
4. Select "Project settings"
5. Scroll down to "Your apps" section
6. If you don't have a web app, click "Add app" and select the web icon `</>`
7. Copy the configuration values (they look like this):

```javascript
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

## Step 2: Create `.env.local` File

Create a file named `.env.local` in the root directory of your project (same level as `package.json`) with the following content:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key-here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-messaging-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
```

**Replace the placeholder values with your actual Firebase configuration values.**

## Step 3: Enable Authentication

1. In Firebase Console, go to "Authentication"
2. Click "Get started"
3. Enable "Email/Password" authentication:
   - Click on "Email/Password"
   - Toggle "Enable" to ON
   - Click "Save"

## Step 4: Set Up Firestore Database

1. In Firebase Console, go to "Firestore Database"
2. Click "Create database"
3. Choose "Start in test mode" (we'll update rules later)
4. Select a location for your database
5. Click "Enable"

## Step 5: Deploy Firestore Rules

1. Copy the contents of `firestore.rules` file
2. In Firebase Console, go to "Firestore Database" > "Rules"
3. Paste the rules and click "Publish"

## Step 6: Restart Your Development Server

After creating `.env.local`:

1. Stop your development server (Ctrl+C)
2. Start it again:
   ```bash
   npm run dev
   ```

The environment variables will be loaded and the Firebase error should be resolved.

## Important Notes

- **Never commit `.env.local` to git** - it contains sensitive credentials
- The `.env.local` file should already be in `.gitignore`
- Make sure all environment variables start with `NEXT_PUBLIC_` for Next.js to expose them to the browser
