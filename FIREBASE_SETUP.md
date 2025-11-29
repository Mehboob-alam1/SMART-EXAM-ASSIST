# 🔥 Firebase Setup Guide

## Quick Setup Steps

### Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"** or **"Create a project"**
3. Enter project name: `smart-exam-assist` (or any name you prefer)
4. Follow the setup wizard
5. Click **"Continue"** when asked about Google Analytics (optional)

### Step 2: Enable Authentication

1. In the left sidebar, click **"Authentication"**
2. Click **"Get started"**
3. Go to **"Sign-in method"** tab
4. Click on **"Email/Password"**
5. Toggle **"Enable"** and click **"Save"**

### Step 3: Create Firestore Database

1. In the left sidebar, click **"Firestore Database"**
2. Click **"Create database"**
3. Select **"Start in test mode"** (for development)
4. Choose a location (e.g., `us-central1` or `europe-west`)
5. Click **"Enable"**

### Step 4: Enable Storage

1. In the left sidebar, click **"Storage"**
2. Click **"Get started"**
3. Accept the default security rules
4. Choose the same location as Firestore
5. Click **"Done"**

### Step 5: Get Your Credentials

1. Click the **gear icon** ⚙️ next to "Project Overview"
2. Select **"Project settings"**
3. Scroll down to **"Your apps"** section
4. Click the **Web icon** `</>` (or "Add app" if no apps exist)
5. Register your app:
   - App nickname: `Smart Exam Assist` (or any name)
   - **Do NOT** check "Also set up Firebase Hosting"
   - Click **"Register app"**
6. Copy the `firebaseConfig` object that appears

### Step 6: Update Config File

Open `src/firebase/config.js` and replace the placeholder values:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSy...", // Your actual API key
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123..."
};
```

**Important:** Replace ALL the values with your actual Firebase credentials!

### Step 7: Set Up Security Rules

#### Firestore Rules

1. Go to **Firestore Database** > **Rules**
2. Replace the default rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /complaints/{complaintId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth != null;
    }
    match /students/{studentId} {
      allow read: if request.auth != null && request.auth.uid == studentId;
      allow write: if request.auth != null && request.auth.uid == studentId;
    }
    match /admins/{adminId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
  }
}
```

3. Click **"Publish"**

#### Storage Rules

1. Go to **Storage** > **Rules**
2. Replace with:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /complaints/{complaintId}/{allPaths=**} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.resource.size < 10 * 1024 * 1024;
    }
  }
}
```

3. Click **"Publish"**

### Step 8: Create Test Users

#### Create a Student User

**Option A: Via Firebase Console**

1. Go to **Authentication** > **Users**
2. Click **"Add user"**
3. Email: `REG12345@university.com`
4. Password: `password123` (or your choice)
5. Click **"Add user"**
6. Copy the **User UID** (you'll need this)

7. Go to **Firestore Database**
8. Click **"Start collection"**
9. Collection ID: `students`
10. Document ID: Paste the User UID from step 6
11. Add these fields:
    - `regNo` (string): `REG12345`
    - `name` (string): `John Doe`
    - `department` (string): `Computer Science`
    - `semester` (string): `3`
    - `createdAt` (timestamp): Current date/time
12. Click **"Save"**

**Option B: Via Code (after app is running)**

Open browser console on the login page and run:
```javascript
// This will be available after you set up the app
// For now, use Option A
```

#### Create an Admin User

1. Go to **Authentication** > **Users**
2. Click **"Add user"**
3. Email: `admin@university.com`
4. Password: `admin123` (or your choice)
5. Click **"Add user"**
6. Copy the **User UID**

7. Go to **Firestore Database**
8. Click **"Start collection"** (or add to existing `admins` collection)
9. Collection ID: `admins`
10. Document ID: Paste the Admin User UID
11. Add these fields:
    - `email` (string): `admin@university.com`
    - `name` (string): `Admin User`
12. Click **"Save"**

## Testing

After completing all steps:

1. Restart your dev server: `npm run dev`
2. Go to `http://localhost:3000`
3. Try logging in:
   - **Student**: Registration Number: `REG12345`, Password: `password123`
   - **Admin**: Email: `admin@university.com`, Password: `admin123`

## Troubleshooting

### Error: "auth/api-key-not-valid"
- Make sure you copied the **entire** API key from Firebase Console
- Check that there are no extra spaces or quotes
- Verify the API key is from the correct Firebase project

### Error: "Permission denied"
- Check that Firestore Security Rules are published
- Verify Storage Rules are published
- Make sure the user is authenticated

### Error: "User not found"
- Verify the user exists in Authentication
- Check that the Firestore document exists with the correct UID
- For students, ensure the `regNo` field matches the registration number used for login

## Need Help?

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firebase Console](https://console.firebase.google.com/)
- Check the browser console for detailed error messages

