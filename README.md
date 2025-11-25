# 🚀 AI Product Analytics Dashboard

Open-source, privacy-first analytics platform for product teams. Track user behavior, analyze metrics, and get AI-powered insights - all without compromising user privacy.

**Complete full-stack solution with React frontend, Python FastAPI backend, Firestore database, and JavaScript tracking SDK.**

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/react-18.2.0-blue.svg)
![Firebase](https://img.shields.io/badge/firebase-10.7.1-orange.svg)
![Tailwind CSS](https://img.shields.io/badge/tailwindcss-3.4.0-38bdf8.svg)

## 🚀 Live Demo

**Production URL:** [https://aiproductanalytics.smart8.co.uk](https://aiproductanalytics.smart8.co.uk)

## ✨ Features

### 📊 Analytics Dashboard
- **Real-time Metrics** - DAU, MAU, churn rate, engagement score
- **Time Series Charts** - Track trends over 7, 30, or 90 days
- **Custom Date Ranges** - Flexible date picker for any period
- **User Segmentation** - Filter by device, location, user type
- **Event Tracking** - Complete event history with search and filters
- **Funnel Analysis** - Visualize user journeys and drop-off points
- **Retention Cohorts** - Track user retention over time
- **Device Breakdown** - Desktop, mobile, tablet analytics
- **Feature Usage** - See which features users love
- **Export Data** - CSV, JSON, and PDF reports
- **Dark Mode** - Beautiful dark theme with persistence

### 🤖 AI-Powered Insights
- **Google Gemini Integration** - AI analyzes your metrics automatically
- **Actionable Recommendations** - Get specific suggestions to improve KPIs
- **Trend Detection** - Identify patterns in user behavior
- **Anomaly Alerts** - Detect unusual patterns
- **Custom Analysis** - Generate insights for specific metrics

### 🔒 Privacy-First & GDPR Compliant
- **No PII Collection** - We don't store personal information by default
- **IP Anonymization** - Last octet removed automatically
- **Do Not Track** - Respects browser DNT setting
- **No Third-Party Cookies** - Uses localStorage only
- **Configurable Retention** - You control how long data is kept
- **User Consent** - Built-in consent management

### 📡 JavaScript Tracking SDK
- **Lightweight** - Only ~5KB minified + gzipped
- **Auto-tracking** - Pageviews, clicks, forms, scrolls
- **Session Management** - Automatic session creation and tracking
- **Batch Sending** - Efficient event batching to reduce requests
- **Custom Events** - Track any custom event you need
- **Error Tracking** - Capture and track errors
- **TypeScript Support** - Full type definitions included

### ⚡ Backend API (Python FastAPI)
- **RESTful API** - Clean, documented endpoints
- **Firebase Auth** - Secure token-based authentication
- **Rate Limiting** - 60 requests/minute per user
- **Data Aggregation** - Daily metrics calculated automatically
- **Batch Processing** - Handle high-volume event ingestion
- **Scheduled Jobs** - Automatic data cleanup and aggregation
- **Real-time Analytics** - Live user tracking

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18.0 or higher)
- **npm** or **yarn**
- **Firebase Account** (free tier works fine)
- **Git**

## 🛠️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/lucasvalenca1/ai_analytics.git
cd ai_analytics
```

### 2. Install Dependencies

```bash
cd frontend
npm install
```

### 3. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or use existing one (Project ID: `aianalytics25lv45`)
3. Enable **Authentication** with Email/Password provider
4. Enable **Firestore Database** (optional for this MVP)
5. Get your Firebase configuration from Project Settings

### 4. Environment Variables

Create a `.env` file in the `frontend` directory:

```bash
cp ../.env.example frontend/.env
```

Update the `.env` file with your Firebase credentials:

```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=aianalytics25lv45.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=aianalytics25lv45
VITE_FIREBASE_STORAGE_BUCKET=aianalytics25lv45.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id_here
VITE_FIREBASE_APP_ID=your_app_id_here
```

### 5. Run Development Server

```bash
npm run dev
```

The application will open at [http://localhost:3000](http://localhost:3000)

## 📦 Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

## 🎨 Project Structure

```
ai_analytics/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth/           # Authentication components
│   │   │   ├── Dashboard/      # Dashboard layout components
│   │   │   ├── Charts/         # Chart and visualization components
│   │   │   └── Common/         # Reusable UI components
│   │   ├── pages/
│   │   │   ├── Login.jsx       # Login page
│   │   │   ├── Register.jsx    # Registration page
│   │   │   └── Dashboard.jsx   # Main dashboard page
│   │   ├── hooks/
│   │   │   └── useAuth.js      # Authentication hook
│   │   ├── lib/
│   │   │   ├── firebase.js     # Firebase configuration
│   │   │   └── sampleData.js   # Sample data generator
│   │   ├── App.jsx             # Main app component with routing
│   │   ├── main.jsx            # Application entry point
│   │   └── index.css           # Global styles with Tailwind
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── index.html
├── .env.example
├── .gitignore
├── LICENSE
└── README.md
```

## 🔒 Authentication

The application uses Firebase Authentication with the following flow:

1. **Registration** - Users create an account with email and password
2. **Login** - Secure authentication with error handling
3. **Protected Routes** - Dashboard accessible only to authenticated users
4. **Session Management** - Automatic session persistence
5. **Logout** - Secure sign-out functionality

### Demo Credentials

For testing purposes:
- Email: `demo@example.com`
- Password: `demo123456`

## 📊 Sample Data

The dashboard displays 90 days of realistic sample analytics data including:

- **User Metrics** - DAU, MAU with growth trends
- **Engagement Metrics** - Session duration, engagement scores
- **Business Metrics** - Revenue, churn rate
- **Feature Analytics** - Usage patterns, device breakdown
- **AI Insights** - Automated recommendations

All data is generated client-side using the `sampleData.js` utility.

## 🎨 Dark Mode

Dark mode is implemented with:
- Tailwind CSS dark mode classes
- localStorage persistence
- Smooth transitions
- System-level color scheme support

Toggle dark mode using the moon/sun icon in the header.

## 🚀 Deployment

### Deploy to Hostinger

1. Build the production version:
   ```bash
   npm run build
   ```

2. Upload the `dist` folder contents to your Hostinger hosting

3. Configure subdomain to point to the uploaded files

4. Update Firebase authorized domains to include your production URL

### Deploy to Other Platforms

This project can be deployed to:
- **Vercel** - `vercel deploy`
- **Netlify** - Drag & drop `dist` folder
- **Firebase Hosting** - `firebase deploy`
- **GitHub Pages** - Use GitHub Actions

## 🧪 Technologies Used

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Charting library
- **Day.js** - Date manipulation

### Backend & Services
- **Firebase Authentication** - User authentication
- **Firebase Firestore** - Database (ready to use)

### Development Tools
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixes

## 📝 Key Learnings

This project demonstrates:

1. **Modern React Patterns** - Hooks, context, custom hooks
2. **Firebase Integration** - Authentication and data management
3. **Responsive Design** - Mobile-first approach
4. **State Management** - React Context API
5. **Code Organization** - Component-based architecture
6. **Performance** - Code splitting, lazy loading
7. **User Experience** - Loading states, error handling
8. **Dark Mode** - Theme persistence and switching

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Lucas Valenca**

- GitHub: [@lucasvalenca1](https://github.com/lucasvalenca1)
- Portfolio: [https://aiproductanalytics.smart8.co.uk](https://aiproductanalytics.smart8.co.uk)

## 🙏 Acknowledgments

- Design inspiration from modern SaaS dashboards
- Firebase for backend services
- Recharts for beautiful data visualizations
- Tailwind CSS for rapid UI development

## 📞 Support

If you have any questions or need help with setup, please open an issue on GitHub.

---

**Built with ❤️ for UK employers to showcase full-stack development skills**
