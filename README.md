## 🚀 Overview

- The Expense Tracker App is a full-stack mobile application for managing daily expenses efficiently
- Provides secure authentication, real-time expense tracking, and category-based analytics
- Built with a clean and responsive UI for Android & iOS

### 🔧 Built With
- React Native (Frontend)
- Node.js + Express (Backend)
- MongoDB (Database)
- JWT Authentication

---

## 🎯 Key Features

### 🔐 Authentication System
- Secure user registration and login
- JWT-based authentication
- Protected API routes
- Password hashing using bcrypt

---

### 💸 Expense Management
- Add expenses with amount, category, date, and note
- Edit existing expenses
- Delete expenses with confirmation
- Real-time UI updates

---

### 📊 Smart Dashboard
- Total expense calculation
- Category-wise breakdown (Food, Travel, Rent, etc.)
- Recent transactions view
- Clean and minimal UI design

---

### ⚙️ System Features
- Form validation (frontend + backend)
- Loading and error state handling
- Context API for global state management
- Modular and scalable architecture

---

## 🧱 Tech Stack

### 📱 Frontend (Mobile)
- React Native
- React Navigation
- Context API
- Axios

### 🌐 Backend (API)
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- Bcrypt.js

---

## 🏗️ System Architecture

- Mobile App (React Native)
  ↓
- REST API (Express.js)
  ↓
- MongoDB Database

---

## 📁 Project Structure

### 📱 Mobile App
- mobile/
  - src/
    - components/
    - screens/
    - navigation/
    - context/
    - services/
    - utils/

---

### 🌐 Backend
- backend/
  - controllers/
  - models/
  - routes/
  - middleware/
  - config/
  - server.js

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository
```bash
git clone https://github.com/monish077/expense-tracker-app.git
cd expense-tracker-app
```

---

### 2️⃣ Backend Setup
```bash
cd backend
npm install
```

Create `.env` file:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start backend:
```bash
npm start
```

---

### 3️⃣ Mobile App Setup
```bash
cd mobile
npm install
npx react-native run-android
```

Complete Installation Guide
For Backend
bash
cd backend
npm install express mongoose jsonwebtoken bcryptjs cors dotenv
Or using package.json (recommended):

bash
cd backend
npm install
For Frontend
bash
cd frontend
npm install expo@latest
npm install @react-navigation/native @react-navigation/stack
npm install react-native-screens react-native-safe-area-context
npm install axios
npm install @react-native-async-storage/async-storage
npm install react-native-chart-kit react-native-svg
npm install expo-linear-gradient
npm install expo-blur
npm install @expo/vector-icons
Or all in one command:

bash
cd frontend
npm install expo @react-navigation/native @react-navigation/stack react-native-screens react-native-safe-area-context axios @react-native-async-storage/async-storage react-native-chart-kit react-native-svg expo-linear-gradient expo-blur @expo/vector-icons



## Package Installation Summary Table

| Package | Purpose | Size |
|---------|---------|------|
| **Backend** | | |
| express | Web server | ~2MB |
| mongoose | MongoDB connection | ~3MB |
| jsonwebtoken | Auth tokens | ~0.5MB |
| bcryptjs | Password encryption | ~1MB |
| cors | Cross-origin requests | ~0.3MB |
| dotenv | Environment variables | ~0.1MB |
| **Frontend** | | |
| expo | React Native framework | ~15MB |
| react-navigation | Screen navigation | ~5MB |
| axios | API calls | ~1MB |
| async-storage | Offline storage | ~0.8MB |
| chart-kit | Charts & graphs | ~2MB |
| linear-gradient | Gradient backgrounds | ~0.5MB |
| expo-blur | Blur effects | ~0.5MB |
| vector-icons | Icons library | ~4MB |

## Troubleshooting Installation

```bash
# If expo command not found
npm install -g expo-cli

# If MongoDB connection error
# Start MongoDB service
sudo systemctl start mongod  # Linux
brew services start mongodb  # Mac

# If permission errors
sudo chown -R $(whoami) ~/.npm

# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules
npm install
---

## 🔐 API Endpoints

### Auth Routes
- POST `/api/auth/register`
- POST `/api/auth/login`

### Expense Routes (Protected)
- GET `/api/expenses`
- POST `/api/expenses`
- PUT `/api/expenses/:id`
- DELETE `/api/expenses/:id`

---

## 📊 Expense Schema

```json
{
  "amount": 1200,
  "category": "Food",
  "date": "2026-04-24",
  "note": "Dinner with friends"
}
```

---

## 🧠 Key Learnings

- Full-stack mobile architecture design
- JWT authentication flow
- REST API development and integration
- State management using Context API
- Async handling in React Native
- Scalable project structure design

---

## 🚀 Future Improvements

- Offline mode using AsyncStorage caching
- Graph-based analytics dashboards
- Monthly budget planning system
- Dark mode support
- Export expenses as PDF/CSV
- Push notifications

---

## 🎥 Demo

<img width="2864" height="1476" alt="Exp-tracker-Login" src="https://github.com/user-attachments/assets/72f87910-e5a9-44b8-9460-74a4cbf41e9c" />


<img width="2864" height="1476" alt="exp-tracker-Register" src="https://github.com/user-attachments/assets/8b64902e-d8c0-4b73-9fec-e8b948314d60" />


<img width="2864" height="1476" alt="exp-tracker-Dashboard1" src="https://github.com/user-attachments/assets/9070538a-b9cb-478c-ae62-f42420c35467" />


<img width="2864" height="1476" alt="exp-tracker-Dashboard2" src="https://github.com/user-attachments/assets/474184f2-a8f7-4ca3-ae8b-f479c37e2a01" />


<img width="2864" height="1476" alt="exp-tracker-AddExpense" src="https://github.com/user-attachments/assets/13c19b1d-2a19-4bd1-913e-0909db327cd7" />


<img width="2864" height="1476" alt="exp-tracker-EditExpense" src="https://github.com/user-attachments/assets/e9234463-3845-4e39-ba74-d7725700a91d" />


<img width="2864" height="1476" alt="exp-tracker-DeleteExpense" src="https://github.com/user-attachments/assets/ab40a4a0-d33a-4c43-a3d6-e986d555fbc6" />




## 👨‍💻 Author

- Monish M  
- Full Stack Developer (React Native + Node.js + MongoDB)
- Location: India  
- Internship Project: Expense Tracker App

---

## ⭐ Project Highlights

- Real-world full-stack mobile application
- Production-level folder structure
- Secure authentication system (JWT)
- Clean UI/UX design
- Scalable backend API architecture

---

## 📌 License

- This project is open-source under the MIT License

