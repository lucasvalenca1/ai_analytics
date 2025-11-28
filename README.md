# Product Analytics Dashboard

A professional, production-ready analytics dashboard built with React 18, Firebase, and Tailwind CSS. This portfolio project demonstrates full-stack development skills including modern frontend architecture, authentication, data visualization, and responsive design.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/react-18.2.0-blue.svg)
![Firebase](https://img.shields.io/badge/firebase-10.7.1-orange.svg)
![Tailwind CSS](https://img.shields.io/badge/tailwindcss-3.4.0-38bdf8.svg)

## 🚀 Live Demo -  "backend in development" - AI + Python integrations.

**Production URL:** [https://aiproductanalytics.smart8.co.uk](https://aiproductanalytics.smart8.co.uk)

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
