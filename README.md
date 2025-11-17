# Product Analytics Dashboard

A professional, production-ready analytics dashboard built with React 18, Firebase, and Tailwind CSS. This portfolio project demonstrates full-stack development skills including modern frontend architecture, authentication, data visualization, and responsive design.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/react-18.2.0-blue.svg)
![Firebase](https://img.shields.io/badge/firebase-10.7.1-orange.svg)
![Tailwind CSS](https://img.shields.io/badge/tailwindcss-3.4.0-38bdf8.svg)

## 🚀 Live Demo

**Production URL:** [https://aiproductanalytics.smart8.co.uk](https://aiproductanalytics.smart8.co.uk)

## 🗺️ Product Roadmap

This project follows an iterative MVP approach, demonstrating strategic product prioritization and agile development practices.

### ✅ Phase 1: MVP Dashboard (v1.0 - Launched November 2025)
**Status:** ✅ **DEPLOYED**

**What's Included:**
- 🔐 Firebase authentication (login/register)
- 📊 Main dashboard with key metrics (DAU, MAU, Churn, Engagement)
- 📈 Interactive data visualizations with Recharts
- 🤖 AI-powered insights cards
- 🌙 Dark mode support
- 📱 Fully responsive design

**Purpose:** Portfolio showcase demonstrating ability to ship production-ready SaaS products

### 📋 Phase 2: Enhanced Analytics (Planned)
**Timeline:** Q1 2026

- 📊 Detailed analytics page with drill-down capabilities
- 👥 User segmentation and cohort analysis
- 📅 Custom date range selection and filtering
- 📥 Export to CSV/PDF functionality
- 📈 Advanced metric calculations and formulas
- 🔍 Search and filter across all data points

### 👥 Phase 3: User Management (Planned)
**Timeline:** Q2 2026

- 📋 User list with advanced filters
- 🔎 User behavior tracking and timeline
- ⭐ Engagement scoring and user health metrics
- 📊 Retention cohorts and survival analysis
- 🏷️ User tagging and segmentation
- 📧 User communication history

### 📊 Phase 4: Advanced Reports (Planned)
**Timeline:** Q2-Q3 2026

- 📧 Scheduled email reports (daily/weekly/monthly)
- 🛠️ Custom report builder with drag-and-drop
- 🧪 A/B test results tracking and statistical analysis
- 💰 Revenue analytics and forecasting
- 📤 Multi-format export (PDF, Excel, Google Sheets)
- 🔗 Shareable report links with permissions

### ⚙️ Phase 5: Settings & Enterprise Features (Planned)
**Timeline:** Q3-Q4 2026

- 👤 Account preferences and customization
- 👥 Team management and role-based access control (RBAC)
- 🔌 API integrations (Google Analytics, Mixpanel, Segment)
- 🔔 Notification settings and alerting rules
- 🔒 Security settings and audit logs
- 🎨 White-label customization options

### 🐍 Phase 6: Python Data Pipeline (Planned)
**Timeline:** Q4 2026

**Backend Enhancement:**
- FastAPI microservice for data processing
- ETL pipeline for real analytics data
- ML-powered churn prediction models
- Anomaly detection algorithms
- User segmentation clustering (K-means, DBSCAN)
- Real-time data streaming with Apache Kafka

**Tech Stack:**
- Python 3.11+ with FastAPI
- Pandas, NumPy for data processing
- Scikit-learn, TensorFlow for ML
- Redis for caching
- PostgreSQL for data warehouse

---

**Current Focus:** Deploying MVP (Phase 1) for portfolio and job applications 🚀

**Next Milestone:** Gather user feedback from portfolio reviewers and hiring managers

## ✨ Features

### Core Functionality
- **Firebase Authentication** - Secure email/password authentication with session management
- **Real-time Dashboard** - Interactive analytics dashboard with 90 days of sample data
- **Data Visualization** - Beautiful charts powered by Recharts
- **Dark Mode** - Persistent theme toggle with localStorage
- **Responsive Design** - Mobile-first design that works on all devices
- **AI Insights** - Sample AI-powered insights and recommendations

### Key Metrics Tracked
- Daily Active Users (DAU)
- Monthly Active Users (MAU)
- Churn Rate
- Engagement Score
- Revenue Trends
- Feature Usage
- Device Breakdown
- User Retention

### Technical Highlights
- **Modern React** - Functional components with hooks
- **Firebase Integration** - Authentication and Firestore ready
- **Tailwind CSS** - Utility-first CSS framework with custom design system
- **Vite** - Lightning-fast build tool and dev server
- **React Router** - Client-side routing with protected routes
- **Code Organization** - Clean folder structure following best practices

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

### Deploy to Hostinger (Detailed Guide)

#### Prerequisites
- Hostinger hosting account (Premium or Business plan recommended)
- FTP/SFTP credentials or File Manager access
- Subdomain configured (e.g., `aiproductanalytics.smart8.co.uk`)

#### Step 1: Build Production Version

Navigate to the frontend directory and build:

```bash
cd frontend
npm install  # If not already installed
npm run build
```

This creates an optimized production build in the `frontend/dist` folder.

#### Step 2: Upload Files to Hostinger

**Option A: Using File Manager (Recommended for beginners)**

1. Log in to Hostinger control panel (hPanel)
2. Go to **Files** → **File Manager**
3. Navigate to your subdomain's root directory (e.g., `/public_html/aiproductanalytics`)
4. Upload ALL contents from `frontend/dist` folder (not the dist folder itself)
   - `index.html`
   - `assets/` folder with all JS and CSS files
5. Ensure file permissions are set to `644` for files and `755` for directories

**Option B: Using FTP/SFTP (Recommended for frequent updates)**

1. Install FileZilla or use command-line SFTP
2. Connect using credentials from Hostinger → **Files** → **FTP Accounts**
3. Navigate to subdomain directory
4. Upload contents of `frontend/dist` (select all files inside dist, not the folder)

```bash
# Example using command-line SFTP
sftp username@yourdomain.com
cd public_html/aiproductanalytics
put -r frontend/dist/*
```

#### Step 3: Configure .htaccess for Single Page Application (SPA)

Create a `.htaccess` file in your subdomain root with the following content:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_FILENAME} !-l
  RewriteRule . /index.html [L]
</IfModule>

# Enable GZIP compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript
</IfModule>

# Browser caching
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>
```

This ensures React Router works correctly with direct URL access and improves performance.

#### Step 4: Configure Firebase Authorized Domains

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `aianalytics25lv45`
3. Navigate to **Authentication** → **Settings** → **Authorized domains**
4. Click **Add domain** and enter your production URL:
   - `aiproductanalytics.smart8.co.uk`
5. Save changes

#### Step 5: Update Environment Variables (If needed)

If your `.env` file contains `localhost` references, update them in your Firebase config before building:

```env
VITE_FIREBASE_API_KEY=your_actual_key
VITE_FIREBASE_AUTH_DOMAIN=aianalytics25lv45.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=aianalytics25lv45
VITE_FIREBASE_STORAGE_BUCKET=aianalytics25lv45.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

#### Step 6: Test Your Deployment

1. Visit your production URL: `https://aiproductanalytics.smart8.co.uk`
2. Test authentication (register/login)
3. Navigate between pages (Dashboard, Analytics, Users, etc.)
4. Test dark mode toggle
5. Test on mobile devices

#### Common Issues & Troubleshooting

**Issue:** Blank page or "Not Found" error
- **Solution:** Ensure `.htaccess` is properly configured and all dist files are uploaded

**Issue:** Authentication fails
- **Solution:** Check Firebase authorized domains include your production URL

**Issue:** Assets not loading (CSS/JS 404 errors)
- **Solution:** Verify all files in `dist/assets` folder are uploaded correctly

**Issue:** Mixed content warnings (HTTP/HTTPS)
- **Solution:** Ensure Hostinger SSL certificate is active for your subdomain

#### Updating Your Deployment

When you make changes:

```bash
cd frontend
npm run build
# Upload new dist/* files via FTP or File Manager
# Clear browser cache and test
```

#### Performance Optimization Checklist

- ✅ GZIP compression enabled (.htaccess)
- ✅ Browser caching configured (.htaccess)
- ✅ SSL certificate active (HTTPS)
- ✅ CDN configured (optional - Hostinger supports Cloudflare)
- ✅ Image optimization (already done via Vite)
- ✅ Code splitting (handled by Vite build)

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
