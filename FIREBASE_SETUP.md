# Firebase Setup Guide for GyanSetu

## Overview
GyanSetu uses Firebase for authentication and Firestore for database storage.

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or select an existing project
3. Enter project name: `gyaansetu` (or your preferred name)
4. Disable Google Analytics (optional)
5. Click "Create project"

## Step 2: Register Your Web App

1. In your Firebase project, click the Web icon (`</>`) to add a web app
2. Enter app nickname: `GyanSetu Web App`
3. Check "Also set up Firebase Hosting" (optional)
4. Click "Register app"
5. Copy the Firebase configuration object

## Step 3: Add Configuration to Your App

Replace the placeholder values in `src/environments/environment.ts` and `src/environments/environment.prod.ts`:

```typescript
export const environment = {
  production: false, // set to true in environment.prod.ts
  firebase: {
    apiKey: "AIza...",              // Your actual API key
    authDomain: "your-app.firebaseapp.com",
    projectId: "your-project-id",
    storageBucket: "your-app.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abc123"
  }
};
```

## Step 4: Enable Authentication Methods

1. In Firebase Console, go to **Authentication** → **Sign-in method**
2. Enable the authentication providers you want:
   - Email/Password (recommended for students/teachers)
   - Google Sign-in (optional)
   - Phone (optional for mobile verification)

## Step 5: Set Up Firestore Database

1. In Firebase Console, go to **Firestore Database**
2. Click "Create database"
3. Choose **Start in test mode** (for development) or **Start in production mode**
4. Select a Firestore location (e.g., `asia-south1` for India)
5. Click "Enable"

### Recommended Firestore Collections:

```
users/
  ├─ {userId}/
      ├─ email: string
      ├─ name: string
      ├─ role: "student" | "teacher"
      ├─ createdAt: timestamp
      └─ profile: object

sessions/
  ├─ {sessionId}/
      ├─ studentId: string
      ├─ teacherId: string
      ├─ subject: string
      ├─ mode: string
      ├─ status: string
      ├─ scheduledAt: timestamp
      └─ price: number

teachers/
  ├─ {teacherId}/
      ├─ subjects: array
      ├─ experience: number
      ├─ qualification: string
      ├─ rating: number
      └─ verified: boolean
```

## Step 6: Configure Firestore Security Rules

Go to **Firestore Database** → **Rules** and set up basic security:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read/write their own data
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Sessions can be read by participants
    match /sessions/{sessionId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth != null && 
        (request.auth.uid == resource.data.studentId || 
         request.auth.uid == resource.data.teacherId);
    }
    
    // Teachers profiles are public read, owner write
    match /teachers/{teacherId} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == teacherId;
    }
  }
}
```

## Step 7: Test Your Setup

Run the development server:

```bash
npm start
```

The app should now connect to Firebase. Check the browser console for any Firebase connection errors.

## Next Steps

- Update AuthService (`src/app/services/auth.ts`) to implement signup/login
- Create Firestore services for users, sessions, teachers
- Add Firebase Authentication to signup modal forms
- Store user data in Firestore after signup

## Useful Firebase Commands

```bash
# Install Firebase CLI globally
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase in your project
firebase init

# Deploy to Firebase Hosting (optional)
firebase deploy
```

## Environment Variables (Production)

For production, never commit real Firebase credentials to Git. Use environment variables or GitHub Secrets for deployment.

Add `src/environments/environment.prod.ts` to `.gitignore` if it contains real credentials.

## Troubleshooting

**Error: "Firebase not initialized"**
- Check that `provideFirebaseApp()` is in `app.config.ts` providers array

**Error: "Permission denied" in Firestore**
- Review your Firestore security rules
- Ensure user is authenticated before accessing protected data

**Error: "Invalid API key"**
- Double-check the `apiKey` value in environment.ts
- Ensure you copied it correctly from Firebase Console

---

For more help, see the [Firebase Documentation](https://firebase.google.com/docs) or [AngularFire Documentation](https://github.com/angular/angularfire).
