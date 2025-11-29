# 🔐 Login Guide - How Students and Admins Login

## 📋 Overview

The system has **two types of users** with different login methods:

1. **Students** → Login with **Registration Number + Password**
2. **Admins** → Login with **Email + Password**

---

## 🎓 Student Login Process

### How It Works:

1. Student enters their **Registration Number** (e.g., `REG12345`)
2. Student enters their **Password**
3. System converts Reg No to email format: `REG12345@university.com`
4. Firebase Authentication uses this email internally
5. System checks if user exists in `students` collection in Firestore
6. If valid → Student Dashboard
7. If invalid → Error message

### Student Login Steps:

1. Go to: `http://localhost:3000/login`
2. Enter **Registration Number**: `REG12345` (example)
3. Enter **Password**: `password123` (example)
4. Click **"Login"**

---

## 👨‍💼 Admin Login Process

### How It Works:

1. Admin enters their **Email** (e.g., `admin@university.com`)
2. Admin enters their **Password**
3. Firebase Authentication authenticates with email
4. System checks if user exists in `admins` collection in Firestore
5. If valid → Admin Dashboard
6. If invalid → Error message

### Admin Login Steps:

1. Go to: `http://localhost:3000/admin-login`
   - Or click "Are you an Admin? Login here" from student login page
2. Enter **Email**: `admin@university.com` (example)
3. Enter **Password**: `admin123` (example)
4. Click **"Login as Admin"**

---

## 🛠️ How to Create Users

### Method 1: Using Firebase Console (Recommended)

#### Create a Student User:

**Step 1: Create Authentication User**

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `whocall-180d0`
3. Click **"Authentication"** in left sidebar
4. Click **"Users"** tab
5. Click **"Add user"** button
6. Enter:
   - **Email**: `REG12345@university.com` ⚠️ **Important**: Must include `@university.com`
   - **Password**: `password123` (or your choice)
7. Click **"Add user"**
8. **Copy the User UID** (you'll need this!)

**Step 2: Create Firestore Document**

1. Go to **"Firestore Database"** in left sidebar
2. Click **"Start collection"** (if first time) or click **"students"** collection
3. Collection ID: `students`
4. Document ID: **Paste the User UID** from Step 1
5. Click **"Add field"** and add:
   - Field: `regNo` | Type: `string` | Value: `REG12345`
   - Field: `name` | Type: `string` | Value: `John Doe`
   - Field: `department` | Type: `string` | Value: `Computer Science`
   - Field: `semester` | Type: `string` | Value: `3`
   - Field: `createdAt` | Type: `timestamp` | Value: (current date/time)
6. Click **"Save"**

**Now the student can login with:**
- Registration Number: `REG12345`
- Password: `password123`

---

#### Create an Admin User:

**Step 1: Create Authentication User**

1. Go to **"Authentication"** > **"Users"**
2. Click **"Add user"**
3. Enter:
   - **Email**: `admin@university.com`
   - **Password**: `admin123` (or your choice)
4. Click **"Add user"**
5. **Copy the User UID**

**Step 2: Create Firestore Document**

1. Go to **"Firestore Database"**
2. Click **"Start collection"** (if first time)
3. Collection ID: `admins`
4. Document ID: **Paste the Admin User UID**
5. Add fields:
   - Field: `email` | Type: `string` | Value: `admin@university.com`
   - Field: `name` | Type: `string` | Value: `Admin User`
6. Click **"Save"**

**Now the admin can login with:**
- Email: `admin@university.com`
- Password: `admin123`

---

### Method 2: Using Code (Advanced)

You can also create users programmatically. Open browser console on the login page and run:

```javascript
// This requires the registerStudent function to be accessible
// For now, use Method 1 (Firebase Console)
```

---

## 📊 Data Structure Summary

### Firestore Collections:

#### `students` Collection
```
students/
  └── {USER_UID}/
      ├── regNo: "REG12345"
      ├── name: "John Doe"
      ├── department: "Computer Science"
      ├── semester: "3"
      └── createdAt: timestamp
```

#### `admins` Collection
```
admins/
  └── {USER_UID}/
      ├── email: "admin@university.com"
      └── name: "Admin User"
```

---

## 🔑 Important Notes

### For Students:
- ✅ Student enters only **Registration Number** (e.g., `REG12345`)
- ✅ System automatically converts to email: `REG12345@university.com`
- ✅ The `regNo` field in Firestore must match what student enters
- ✅ Email in Firebase Auth must be: `{regNo}@university.com`

### For Admins:
- ✅ Admin enters **full email** (e.g., `admin@university.com`)
- ✅ Email in Firebase Auth must match email in Firestore `admins` collection
- ✅ Admin must have document in `admins` collection

### Security:
- ✅ Both users must exist in **Firebase Authentication**
- ✅ Both users must have corresponding document in **Firestore**
- ✅ System checks Firestore to verify user type (student vs admin)
- ✅ If Firestore document doesn't exist → Login fails

---

## 🧪 Test Login Credentials

After creating users, test with:

### Student Test:
- **URL**: `http://localhost:3000/login`
- **Registration Number**: `REG12345`
- **Password**: `password123`

### Admin Test:
- **URL**: `http://localhost:3000/admin-login`
- **Email**: `admin@university.com`
- **Password**: `admin123`

---

## ❌ Common Errors & Solutions

### Error: "Invalid credentials"
- **Cause**: User doesn't exist in Firebase Authentication
- **Solution**: Create user in Authentication first

### Error: "Access denied. Only authorized admins."
- **Cause**: Admin user doesn't have document in `admins` collection
- **Solution**: Create document in Firestore `admins` collection with User UID

### Error: Login succeeds but wrong dashboard shows
- **Cause**: User exists in Auth but not in correct Firestore collection
- **Solution**: Ensure student has document in `students` collection, admin in `admins` collection

### Error: "User not found" after login
- **Cause**: User exists in Auth but Firestore document is missing
- **Solution**: Create the corresponding Firestore document

---

## 📝 Quick Setup Checklist

- [ ] Enable Email/Password authentication in Firebase
- [ ] Create student user in Authentication (`REG12345@university.com`)
- [ ] Create student document in Firestore `students` collection
- [ ] Create admin user in Authentication (`admin@university.com`)
- [ ] Create admin document in Firestore `admins` collection
- [ ] Test student login
- [ ] Test admin login

---

## 🎯 Example: Complete Student Setup

1. **Firebase Console** → **Authentication** → **Add user**
   - Email: `REG12345@university.com`
   - Password: `password123`
   - UID: `abc123xyz...` (copy this!)

2. **Firebase Console** → **Firestore Database** → **Start collection**
   - Collection: `students`
   - Document ID: `abc123xyz...` (paste UID)
   - Fields:
     ```
     regNo: "REG12345"
     name: "John Doe"
     department: "Computer Science"
     semester: "3"
     createdAt: [current timestamp]
     ```

3. **Test Login**:
   - Go to `/login`
   - Enter: `REG12345`
   - Password: `password123`
   - ✅ Should redirect to Student Dashboard

---

## 🎯 Example: Complete Admin Setup

1. **Firebase Console** → **Authentication** → **Add user**
   - Email: `admin@university.com`
   - Password: `admin123`
   - UID: `def456uvw...` (copy this!)

2. **Firebase Console** → **Firestore Database** → **Start collection**
   - Collection: `admins`
   - Document ID: `def456uvw...` (paste UID)
   - Fields:
     ```
     email: "admin@university.com"
     name: "Admin User"
     ```

3. **Test Login**:
   - Go to `/admin-login`
   - Email: `admin@university.com`
   - Password: `admin123`
   - ✅ Should redirect to Admin Dashboard

---

That's it! Your login system is ready! 🚀

