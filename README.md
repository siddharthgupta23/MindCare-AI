# 🧠 MindCare AI - Mental Well-Being Companion

> **AI-powered emotional pattern detection for students**

MindCare AI is a comprehensive MERN stack mental health platform that helps students track their emotional well-being through daily check-ins and receive personalized insights powered by AI pattern detection. Unlike chatbot therapists, we focus on detecting emotional trends like "Gradual Burnout", "Weekend Recovery", and "Exam Stress Spike" to provide actionable support before stress becomes overwhelming.

> **> **Disclaimer:** MindCare AI is an educational project and does not replace professional medical advice. 




## ✨ Key Features

### 🔐 **User Authentication**
- Secure JWT-based authentication
- Password hashing with bcrypt
- Persistent login sessions
- Protected routes

### 📊 **Mental Health Assessment**
- **PHQ-9** (Depression screening)
- **GAD-7** (Anxiety assessment)
- **Stress evaluation** (Academic, social, family pressures)
- Automated scoring and severity classification

### 🤖 **Emotional Trend AI (USP)**
**No chatbot nonsense. Pattern detection over diagnosis.**

The AI engine detects:
- **Gradual Burnout**: Declining mood over 7+ days
- **Weekend Recovery**: Consistent mood improvement on weekends
- **Exam Stress Spike**: Sudden stress increase with recovery
- **Chronic Anxiety**: Persistent anxious moods (10+ days)
- **Emotional Volatility**: Rapid mood swings

### 💡 **Personalized Recommendations**
- Severity-based suggestions (low, moderate, high, critical)
- Pattern-specific coping strategies
- Stress escalation system
-- Mental health resources & helpline information(9152987821)


### 📈 **Interactive Dashboard**
- Mood trend visualization (Line charts)
- Mood distribution (Pie charts)
- AI-detected pattern cards
- Personalized recommendation feed
- Real-time statistics

---

## 🛠️ Tech Stack

### **Frontend**
- **React.js** (v18+) - UI framework
- **Tailwind CSS** - Premium styling with custom animations
- **Framer Motion** - Smooth animations and transitions
- **Recharts** - Data visualization
- **Zustand** - State management
- **React Router** - Client-side routing
- **Axios** - HTTP client

### **Backend**
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Express Validator** - Input validation

---

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)
- npm or yarn

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/mindcare-ai.git
cd mindcare-ai
```

### 2. Backend Setup
```bash
cd backend
npm install
```

**Add Nodemon **
```bash
npm install --save-dev nodemon
```
The backend already uses nodemon in the `dev` script (`npm run dev`), so after installing it, running `npm run dev` will restart the server automatically when you change backend files.

Create `.env` file:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/mindcare


JWT_SECRET=mindcare-secret-key-2026
NODE_ENV=development
```

Start backend server:
```bash
npm start
# or for development with auto-reload:
npm run dev
```

Server runs at: `http://localhost:5000`

### 3. Frontend Setup
```bash
cd ../client
npm install
```

Start development server:
```bash
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## ▶️ How to Run the Project

After you’ve completed the [Installation & Setup](#-installation--setup) above:

1. **Start MongoDB** (if using a local database)
   - Start the MongoDB service (e.g. run `mongod` or start MongoDB from Services / MongoDB Compass).
   - If you use **MongoDB Atlas**, no local MongoDB is needed; ensure `MONGO_URI` in `backend/.env` points to your cluster.

2. **Start the backend**
   - From the project root:
   ```bash
   cd backend
   npm run dev
   ```
   - Backend runs at **http://localhost:5000** (or the `PORT` in your `.env`).

3. **Start the frontend** (in a new terminal)
   - From the project root:
   ```bash
   cd client
   npm run dev
   ```
   - Frontend runs at **http://localhost:5173**.

4. **Open the app**
   - In your browser go to **http://localhost:5173** and sign up or log in.

**Quick recap:** Keep both terminals open (backend + frontend). For production-style run without auto-reload use `npm start` in the backend and `npm run build` then serve the `client/dist` folder for the frontend.

---

## 🚀 Complete Workflow

### **1. User Registration**
1. Navigate to `http://localhost:5173`
2. Click "Get Started Free" or "Sign Up"
3. Fill in:
   - Full Name
   - Email
   - Password (min 6 characters)
   - Age (optional)
   - Institution (optional)
4. Password strength indicator shows real-time feedback
5. Click "Sign Up"

### **2. Initial Mental Health Assessment**
After registration, users are redirected to a multi-step assessment:

**Step 1: Depression Assessment (PHQ-9)**
- 9 questions rated 0-3
- Covers interest, mood, sleep, energy, appetite, self-worth, concentration

**Step 2: Anxiety Assessment (GAD-7)**
- 7 questions rated 0-3
- Covers nervousness, worry, relaxation, restlessness, irritability, fear

**Step 3: Stress Assessment**
- 4 questions rated 0-4
- Covers overwhelm, academic pressure, social pressure, family expectations

**Scoring:**
- Depression: 0-27 (Minimal/Mild/Moderate/Severe)
- Anxiety: 0-21 (Minimal/Mild/Moderate/Severe)
- Stress: 0-16 (Low/Moderate/High/Very High)

### **3. Dashboard Overview**
After assessment, users see:
- **Quick Actions**: Log Mood, Retake Assessment
- **Stats Cards**: Total check-ins, Most common mood, Average intensity
- **AI Pattern Cards**: Detected emotional trends
- **Recommendations**: Personalized based on patterns and assessment
- **Charts**: Mood trend (line), Distribution (pie)

### **4. Daily Mood Logging**
Click "Log Mood" to track daily emotions:
1. Select mood: Happy, Calm, Neutral, Stressed, Anxious
2. Set intensity: 1-10 slider
3. Add triggers (optional): Exam, deadline, social event, etc.
4. Write note (optional)
5. Click "Save My Mood"

**AI Pattern Detection Triggers:**
- Runs automatically after each mood entry
- Analyzes last 30 days of data
- Detects patterns in background
- Updates dashboard with new insights

### **5. AI Pattern Detection Examples**

**Example 1: Gradual Burnout**
```
User logs: Stressed (7) → Stressed (8) → Anxious (9) → Overwhelmed (9) → Anxious (10)
AI detects: "Gradual Burnout" pattern
Recommendations:
- Take a mental health day
- Reach out to counselor
- Practice deep breathing
- Helpline: 9152987821
```

**Example 2: Weekend Recovery**
```
Mon-Fri: Stressed (7-8)
Sat-Sun: Happy (9), Calm (8)
AI detects: "Weekend Recovery" pattern
Recommendations:
- Incorporate mini-breaks during weekdays
- Maintain consistent sleep schedule
- Identify what makes weekends restorative
```

**Example 3: Exam Stress Spike**
```
Before exam: Anxious (9)
During exam: Overwhelmed (10)
After exam: Calm (6), Happy (7)
AI detects: "Exam Stress Spike" pattern
Recommendations:
- You handled this well!
- Use Pomodoro technique
- Plan ahead for future stressful periods
```

### **6. Personalized Recommendations**
Based on assessment scores and detected patterns:

**Low Stress:**
- Positive reinforcement
- Habit building suggestions
- Preventive strategies

**Moderate Stress:**
- Coping strategies
- Breathing exercises
- Time management tips

**High/Critical Stress:**
- Professional support resources
- Mental health helpline: **9152987821**
- Urgent coping techniques
- Counseling service contacts

---

## 📁 Project Structure

```
mindcare-ai/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── middleware/
│   │   └── auth.js                # JWT authentication
│   ├── models/
│   │   ├── User.js                # User schema
│   │   ├── Assessment.js          # Mental health assessment
│   │   ├── Mood.js                # Mood entry schema
│   │   └── EmotionalPattern.js    # AI-detected patterns
│   ├── routes/
│   │   ├── auth.js                # Authentication routes
│   │   ├── assessment.js          # Assessment routes
│   │   └── moods.js               # Mood tracking routes
│   ├── utils/
│   │   └── aiEngine.js            # AI pattern detection logic
│   ├── index.js                   # Server entry point
│   ├── package.json
│   └── .env
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx         # Navigation bar
│   │   │   └── ProtectedRoute.jsx # Route protection
│   │   ├── pages/
│   │   │   ├── Landing.jsx        # Public homepage
│   │   │   ├── Login.jsx          # Login page
│   │   │   ├── Signup.jsx         # Registration page
│   │   │   ├── Assessment.jsx     # Mental health assessment
│   │   │   ├── Dashboard.jsx      # Main dashboard
│   │   │   └── MoodTracker.jsx    # Mood logging
│   │   ├── store/
│   │   │   └── authStore.js       # Zustand auth state
│   │   ├── App.jsx                # Main app with routing
│   │   ├── index.css              # Global styles + Tailwind
│   │   └── main.jsx               # React entry point
│   ├── tailwind.config.js
│   ├── package.json
│   └── index.html
│
└── README.md
```

---

## 🎨 Design Philosophy

### **Premium Aesthetics**
- **Glassmorphism**: Frosted glass cards with backdrop blur
- **Dynamic Gradients**: Animated background with 15s shift cycle
- **Smooth Animations**: Framer Motion for all transitions
- **Custom Colors**: Primary blue (#0ea5e9), Accent purple (#8b5cf6)

### **User Experience**
- **Mobile-first**: Responsive design for all devices
- **Accessibility**: High contrast, clear typography
- **Privacy-focused**: Anonymous data, no personal identification
- **Non-intrusive**: Gentle prompts, no pushy notifications

---

## 🔌 API Endpoints

### **Authentication**
```
POST   /api/auth/register    # Register new user
POST   /api/auth/login       # Login user
GET    /api/auth/me          # Get current user
POST   /api/auth/logout      # Logout user
```

### **Assessment**
```
POST   /api/assessment           # Submit assessment
GET    /api/assessment/latest    # Get latest assessment
GET    /api/assessment/history   # Get assessment history
```

### **Moods**
```
POST   /api/moods                  # Log mood entry
GET    /api/moods                  # Get mood history (default: 30 days)
GET    /api/moods/stats            # Get mood statistics
GET    /api/moods/patterns         # Get AI-detected patterns
GET    /api/moods/recommendations  # Get personalized recommendations
DELETE /api/moods                  # Clear mood history
```

---

## 🧪 Testing the Application

### **1. Test Authentication**
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"test123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'
```

### **2. Test Mood Logging**
```bash
# Log mood (requires auth token)
curl -X POST http://localhost:5000/api/moods \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"mood":"Stressed","intensity":7,"note":"Exam tomorrow"}'
```

### **3. Test Pattern Detection**
1. Log 7+ moods with declining trend
2. Check `/api/moods/patterns` endpoint
3. Should detect "Gradual Burnout" pattern

---

## 🌐 Deployment

### **Backend (Heroku/Railway)**
1. Set environment variables
2. Update CORS origin to production URL
3. Deploy with `git push heroku main`

### **Frontend (Vercel/Netlify)**
1. Update API_URL in `authStore.js`
2. Build: `npm run build`
3. Deploy `dist` folder

### **MongoDB Atlas**
1. Create cluster
2. Whitelist IP addresses
3. Update `MONGO_URI` in `.env`

---

## 🔒 Security Features

- **Password Hashing**: Bcrypt with salt rounds
- **JWT Tokens**: 30-day expiration
- **Protected Routes**: Middleware authentication
- **Input Validation**: Express-validator
- **CORS**: Configured for specific origins
- **Environment Variables**: Sensitive data in `.env`

---

## 📊 AI Pattern Detection Algorithm

### **Detection Logic**
```javascript
// Gradual Burnout Detection
if (decliningMoodFor7Days && currentMood <= 4) {
  createPattern('gradual_burnout', severity: 'high');
}

// Weekend Recovery Detection
if (weekendMoodImprovement >= 2) {
  createPattern('weekend_recovery', severity: 'low');
}

// Stress Spike Detection
if (suddenDrop && quickRecovery) {
  createPattern('exam_stress_spike', severity: 'moderate');
}
```

### **Recommendation Engine**
```javascript
if (severity === 'critical') {
  recommendations.push('Contact helpline: 9152987821');
} else if (severity === 'high') {
  recommendations.push('Consider professional support');
} else {
  recommendations.push('Practice self-care activities');
}
```

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/AmazingFeature`
3. Commit changes: `git commit -m 'Add AmazingFeature'`
4. Push to branch: `git push origin feature/AmazingFeature`
5. Open Pull Request

---



---

## 📞 Support

**Mental Health Helpline**: 9152987821 (Available 24/7)



- GitHub Issues: [Create Issue](https://github.com/yourusername/mindcare-ai/issues)

---

## 🙏 Acknowledgments

- **PHQ-9 & GAD-7**: Validated mental health screening tools
- **Delhi Students**: Primary target audience
- **Mental Health Professionals**: For guidance on assessment design

---

**Built with ❤️ for student mental well-being**
