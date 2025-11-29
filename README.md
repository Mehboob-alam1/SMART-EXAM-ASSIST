# 🎓 Smart Exam Assist - Online Exam Issue Reporting System

Complete system for managing issue reports during online exams, with separate portals for students and administrators.

## 🚀 Features

### 👨‍🎓 Student Portal
- ✅ Login with Registration Number + Password
- ✅ Dashboard with personal statistics
- ✅ Report issues with detailed form
- ✅ Upload screenshots and voice notes
- ✅ Track complaint status (Pending / In Review / Resolved)
- ✅ View complaint history

### 👨‍💼 Admin Portal
- ✅ Admin-only login
- ✅ Dashboard with global statistics
- ✅ View all complaints
- ✅ Search and status filters
- ✅ Change complaint status
- ✅ Reply to complaints
- ✅ Detailed view with attachments
- ✅ **Create student accounts** (NEW!)
- ✅ **Admin signup** (NEW!)

## 🛠️ Technologies

- **React 18** - UI Framework
- **Vite** - Build tool
- **React Router** - Routing
- **Firebase Authentication** - Authentication system
- **Cloud Firestore** - NoSQL Database
- **Firebase Storage** - File storage (screenshots, audio)
- **TailwindCSS** - Styling
- **Lucide React** - Icons
- **date-fns** - Date handling

## 📦 Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd smart_exam_assist
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure Firebase**

   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project
   - Enable Authentication (Email/Password)
   - Create a Firestore database
   - Enable Storage
   - Copy credentials to `src/firebase/config.js`

4. **Start development server**
```bash
npm run dev
```

## 🔥 Firebase Configuration

### 1. Authentication
- Enable **Email/Password** in Authentication > Sign-in method

### 2. Firestore Database

Create the following collections:

#### Collection: `students`
```javascript
{
  regNo: "REG12345",
  name: "John Doe",
  department: "Computer Science",
  semester: "3",
  createdAt: "2024-01-15T10:30:00Z"
}
```

#### Collection: `admins`
```javascript
{
  email: "admin@university.com",
  name: "Admin Name",
  createdAt: "2024-01-15T10:30:00Z"
}
```

#### Collection: `complaints`
```javascript
{
  studentRegNo: "REG12345",
  examName: "Mathematics - Final Exam",
  issueType: "Technical Issue",
  description: "Detailed description...",
  timestamp: "2024-01-15T10:30:00Z",
  screenshotURL: "https://...",
  voiceNoteURL: "https://...",
  status: "pending", // pending | inReview | resolved
  adminReply: null,
  repliedAt: null
}
```

### 3. Firestore Security Rules

See `firestore.rules` file in the project root. Key rules:
- Students can read/write only their own complaints
- Admins can read all complaints and update any complaint
- Admins can create students
- Students can only read their own data

### 4. Storage Rules

See `storage.rules` file in the project root. Key rules:
- Authenticated users can read files
- Authenticated users can upload files (max 10MB)

## 👤 User Setup

### Create an Admin (NEW - Recommended Method)

**Option 1: Using Admin Signup (Easiest)**
1. Go to `/admin-signup`
2. Fill the form (name, email, password)
3. Click "Create Admin Account"
4. Login with your credentials

**Option 2: Using Firebase Console**
1. Create user in Firebase Auth with admin email
2. Create document in Firestore `admins` collection with:
```javascript
{
  email: "admin@university.com",
  name: "Admin Name"
}
```

### Create a Student (NEW - Recommended Method)

**Option 1: Using Admin Dashboard (Easiest)**
1. Login as admin
2. Click "Create Student" button in Admin Dashboard
3. Fill the form with student details
4. Student account is created automatically with authentication

**Option 2: Using Firebase Console**
1. Create user in Firebase Auth with email: `REG12345@university.com`
2. Password: chosen password
3. Create document in Firestore `students` collection with student data

## 📁 Project Structure

```
smart_exam_assist/
├── src/
│   ├── components/
│   │   ├── Layout.jsx
│   │   └── ProtectedRoute.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── firebase/
│   │   ├── config.js
│   │   ├── auth.js
│   │   ├── firestore.js
│   │   └── storage.js
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── AdminLogin.jsx
│   │   ├── AdminSignup.jsx (NEW)
│   │   ├── StudentDashboard.jsx
│   │   ├── AdminDashboard.jsx
│   │   ├── CreateStudent.jsx (NEW)
│   │   ├── ReportIssue.jsx
│   │   └── ViewComplaint.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
├── tailwind.config.js
├── firestore.rules
├── storage.rules
└── README.md
```

## 🎨 UI Features

- Modern and responsive design
- Smooth animations
- Visual feedback for all actions
- User-friendly error handling
- Clean and intuitive interface

## 🔒 Security

- Protected routes for authentication
- Admin role verification
- Client-side input validation
- Firestore Security Rules for data protection
- Secure file uploads with size limits

## 📝 Important Notes

- Students use Registration Number for login, but Firebase uses email format internally: `REG12345@university.com`
- Complaints are real-time thanks to Firestore listeners
- Uploads are handled via Firebase Storage
- Registration Numbers are automatically converted to uppercase
- All passwords must be at least 6 characters

## 🚀 Deployment

### Vercel
```bash
npm run build
vercel deploy
```

### Firebase Hosting
```bash
npm run build
firebase deploy --only hosting
```

### Netlify
```bash
npm run build
# Deploy the dist folder to Netlify
```

## 📚 Documentation

- **LOGIN_GUIDE.md** - Complete guide on how login works
- **FIREBASE_SETUP.md** - Detailed Firebase setup instructions
- **FEATURES.md** - New features documentation
- **SETUP.md** - Step-by-step setup guide

## 🧪 Testing

### Test Admin Signup
1. Go to `/admin-signup`
2. Create an admin account
3. Login with created credentials

### Test Create Student
1. Login as admin
2. Click "Create Student"
3. Create a student account
4. Logout and login as student with Registration Number

## ❌ Common Issues

### Error: "auth/api-key-not-valid"
- Make sure Firebase credentials are correctly set in `src/firebase/config.js`
- Verify the API key is from the correct Firebase project

### Error: "Permission denied"
- Check Firestore Security Rules are published
- Verify Storage Rules are published
- Ensure user is authenticated

### Error: "User not found"
- Verify user exists in Firebase Authentication
- Check Firestore document exists with correct UID
- For students, ensure `regNo` field matches registration number used for login

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License

## 👨‍💻 Developed with ❤️

Smart Exam Assist - Professional system for managing issue reports during online exams.

---

## 🆕 What's New

### Version 1.1.0
- ✅ Admin Signup page
- ✅ Create Student from Admin Dashboard
- ✅ Improved user management
- ✅ Better error handling
- ✅ Updated Security Rules

For detailed information about new features, see **FEATURES.md**
