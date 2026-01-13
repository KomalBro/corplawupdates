# Firestore Debugging Guide

## Error: "Expected first argument to collection() to be a CollectionReference..."

This error usually means Firestore isn't properly initialized. Follow these steps:

## Step 1: Restart Development Server

**IMPORTANT:** After creating/updating `.env.local`, you MUST restart your dev server:

1. Stop the server (Ctrl+C in terminal)
2. Start it again: `npm run dev`

Environment variables are only loaded when the server starts!

## Step 2: Verify Firebase Configuration

Check that `.env.local` exists and has all required variables:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyBe2PpW2Nzpqc5D_8uwxRoKGklJARx7TfA
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=corplawupdates-c3c2a.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=corplawupdates-c3c2a
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=corplawupdates-c3c2a.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=458701663408
NEXT_PUBLIC_FIREBASE_APP_ID=1:458701663408:web:734183c3662f3282081f75
```

## Step 3: Check Browser Console

Open browser console (F12) and look for:
- Firebase initialization errors
- Environment variable errors
- Firestore connection errors

## Step 4: Verify Firestore is Enabled

1. Go to Firebase Console: https://console.firebase.google.com/
2. Select your project: `corplawupdates-c3c2a`
3. Go to "Firestore Database"
4. Make sure it's enabled and created

## Step 5: Check Firestore Rules

Go to Firestore Database → Rules and ensure blogs collection is readable:

```javascript
match /blogs/{blogId} {
  allow read: if true; // Public read
  allow write: if isAdmin();
}
```

## Common Issues

### Issue 1: Server Not Restarted
**Solution:** Restart dev server after changing `.env.local`

### Issue 2: Firestore Not Enabled
**Solution:** Enable Firestore in Firebase Console

### Issue 3: Wrong Project ID
**Solution:** Verify project ID matches Firebase Console

### Issue 4: Network/Firewall Blocking
**Solution:** Check if Firebase is accessible from your network

## Test Firestore Connection

After restarting, try creating a blog. Check the browser console for detailed error messages.
