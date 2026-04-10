# Firebase Setup Guide for V2G India Hub

## Overview
Your V2G India Hub website now has a complete authentication and user profile system powered by Firebase. This guide will help you set up Firebase for your project.

---

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or "Create a project"
3. Enter project name: `v2g-india-hub` (or your preferred name)
4. (Optional) Enable Google Analytics
5. Click "Create project"

---

## Step 2: Register Your Web App

1. In your Firebase project dashboard, click the **Web icon** (`</>`) to add a web app
2. Enter app nickname: `V2G India Hub Web`
3. (Optional) Set up Firebase Hosting (not required for this setup)
4. Click "Register app"
5. **Copy the Firebase configuration** (you'll need this in Step 4)

The configuration looks like this:
```javascript
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc..."
};
```

---

## Step 3: Enable Authentication Methods

1. In Firebase Console, go to **Build > Authentication**
2. Click "Get started"
3. Go to the **Sign-in method** tab

### Enable Email/Password:
- Click "Email/Password"
- Toggle "Enable"
- Click "Save"

### Enable Google Sign-In (Optional but Recommended):
- Click "Google"
- Toggle "Enable"
- Select a support email
- Click "Save"

---

## Step 4: Configure Firestore Database

1. In Firebase Console, go to **Build > Firestore Database**
2. Click "Create database"
3. Choose **Start in production mode** (we'll add security rules next)
4. Select your region (choose closest to India, e.g., `asia-south1`)
5. Click "Enable"

### Set up Security Rules:
1. Go to the **Rules** tab
2. Replace the default rules with these:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection - users can only read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

3. Click "Publish"

---

## Step 5: Update Your Code

1. Open `src/config/firebase.ts`
2. Replace the placeholder values with your actual Firebase configuration:

```typescript
const firebaseConfig = {
  apiKey: "YOUR_ACTUAL_API_KEY",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

---

## Step 6: Test Your Authentication

1. Start your development server:
   ```bash
   pnpm run dev
   ```

2. Navigate to `/signup` to create a test account
3. Try logging in at `/login`
4. Complete your profile at `/profile-setup`
5. Check Firebase Console > Authentication to see your test user
6. Check Firestore Database > users collection to see the saved profile

---

## Features Included

### ✅ Authentication System
- Email/password signup and login
- Google OAuth sign-in
- Secure session management
- Auto-login for returning users
- Logout functionality

### ✅ User Profile System
- Vehicle details storage (car name, brand, registration)
- Personal information (phone, location)
- Auto-filled email from authentication
- Profile editing capability

### ✅ Protected Routes
- `/profile-setup` requires authentication
- Auto-redirect to login for unauthenticated users
- Loading states during auth checks

### ✅ Personalization
- Hero section shows user's car details
- Navigation displays profile link
- Custom messaging based on user data

### ✅ Security
- Production-mode Firestore rules
- Users can only access their own data
- Input validation on all forms
- Secure Firebase SDKs

---

## User Flow

1. **New User:**
   - Visits website → Clicks "Get Started"
   - Signs up with email/password or Google
   - Redirected to profile setup
   - Fills vehicle details
   - Redirected to personalized homepage

2. **Returning User:**
   - Auto-logged in (if session active)
   - Sees personalized content immediately
   - Can update profile anytime

3. **Guest User:**
   - Can browse all public content
   - "Get Started" button prompts login/signup
   - Must authenticate to save vehicle profile

---

## Troubleshooting

### Issue: "Firebase: Error (auth/configuration-not-found)"
**Solution:** Make sure you've replaced all placeholder values in `src/config/firebase.ts` with your actual Firebase config.

### Issue: "Missing or insufficient permissions"
**Solution:** Check that Firestore security rules are properly set up (see Step 4).

### Issue: Google Sign-In not working
**Solution:** Verify Google authentication is enabled in Firebase Console > Authentication > Sign-in method.

### Issue: Users not appearing in Firestore
**Solution:** Make sure the user completed the profile setup form and clicked "Save Profile".

---

## Next Steps

1. **Customize**: Modify the profile fields in `ProfileSetup.tsx` to match your needs
2. **Enhance**: Add more personalized features using `userProfile` data
3. **Deploy**: When ready, deploy your Firebase project and update the config for production
4. **Monitor**: Use Firebase Console to monitor authentication and database usage

---

## Support

For Firebase-specific issues, refer to:
- [Firebase Documentation](https://firebase.google.com/docs)
- [Firebase Auth Guide](https://firebase.google.com/docs/auth)
- [Firestore Guide](https://firebase.google.com/docs/firestore)

---

Your authentication system is now fully integrated and ready to use! 🎉
