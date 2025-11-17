# 🚀 Deployment Checklist

Use this checklist to ensure a smooth deployment of your Product Analytics Dashboard to Hostinger.

## Pre-Deployment Checklist

### 1. Environment Setup
- [ ] Node.js v18+ installed
- [ ] All dependencies installed (`npm install`)
- [ ] Firebase project created (`aianalytics25lv45`)
- [ ] Firebase Authentication enabled (Email/Password provider)
- [ ] `.env` file configured in `frontend/` directory with correct Firebase credentials
- [ ] Hostinger account active with subdomain configured

### 2. Code Quality
- [ ] All features tested locally (`npm run dev`)
- [ ] Production build successful (`npm run build`)
- [ ] No console errors in browser
- [ ] Authentication works (login/register)
- [ ] Dark mode toggles correctly
- [ ] All charts render properly
- [ ] Mobile responsiveness verified

### 3. Firebase Configuration
- [ ] Firebase project created
- [ ] Authentication enabled with Email/Password
- [ ] Firestore database created (optional for MVP)
- [ ] Firebase config copied to `.env`
- [ ] Test user created for demo purposes

## Deployment Checklist

### Step 1: Build Production Version
```bash
cd frontend
npm run build
```
- [ ] Build completes without errors
- [ ] `dist/` folder created with files:
  - [ ] `index.html`
  - [ ] `assets/` folder with CSS files
  - [ ] `assets/` folder with JS files

### Step 2: Hostinger Setup
- [ ] Logged into Hostinger hPanel
- [ ] Subdomain configured: `aiproductanalytics.smart8.co.uk`
- [ ] SSL certificate active (HTTPS enabled)
- [ ] File Manager or FTP credentials ready

### Step 3: Upload Files
- [ ] Navigated to subdomain directory (e.g., `/public_html/aiproductanalytics`)
- [ ] Uploaded ALL contents from `dist/` folder (not the folder itself)
- [ ] Verified `index.html` is in root
- [ ] Verified `assets/` folder is uploaded with all files
- [ ] File permissions set correctly (644 for files, 755 for directories)

### Step 4: Configure .htaccess
- [ ] Copied `.htaccess.example` content
- [ ] Created `.htaccess` file in subdomain root
- [ ] Pasted configuration
- [ ] Saved file

### Step 5: Firebase Authorized Domains
- [ ] Opened Firebase Console
- [ ] Navigated to Authentication → Settings → Authorized domains
- [ ] Added production domain: `aiproductanalytics.smart8.co.uk`
- [ ] Saved changes

## Post-Deployment Testing

### Functionality Testing
- [ ] Visit production URL: `https://aiproductanalytics.smart8.co.uk`
- [ ] Homepage loads without errors
- [ ] Register new account works
- [ ] Login works with test credentials
- [ ] Dashboard displays with sample data
- [ ] All charts render correctly
- [ ] Metric cards show data
- [ ] AI Insights cards visible
- [ ] Dark mode toggle works
- [ ] Theme preference persists after refresh

### Navigation Testing
- [ ] Sidebar links accessible (even if placeholder pages)
- [ ] Logout button works
- [ ] Redirects to login when not authenticated
- [ ] Redirects to dashboard when authenticated and visiting `/login`
- [ ] Direct URL access works (e.g., `/dashboard`)

### Performance Testing
- [ ] Page loads in under 3 seconds
- [ ] No console errors in browser
- [ ] No 404 errors for assets
- [ ] HTTPS loads correctly (no mixed content warnings)
- [ ] Lighthouse score > 80 (run in Chrome DevTools)

### Mobile Testing
- [ ] Tested on iPhone/Android (or simulator)
- [ ] Responsive layout works
- [ ] Touch interactions work
- [ ] Charts are readable on mobile
- [ ] Sidebar menu works (if mobile menu implemented)

### Cross-Browser Testing
- [ ] Chrome (latest version)
- [ ] Firefox (latest version)
- [ ] Safari (if available)
- [ ] Edge (if available)

## Troubleshooting Checklist

### If you see a blank page:
- [ ] Check browser console for errors
- [ ] Verify all dist files uploaded correctly
- [ ] Check `.htaccess` configuration
- [ ] Verify subdomain points to correct directory

### If authentication fails:
- [ ] Check Firebase authorized domains
- [ ] Verify `.env` credentials are correct
- [ ] Check Firebase Authentication is enabled
- [ ] Test with known working credentials

### If assets don't load (404 errors):
- [ ] Verify `assets/` folder uploaded completely
- [ ] Check file paths are relative (no hardcoded localhost)
- [ ] Verify Vite build completed successfully

### If dark mode doesn't persist:
- [ ] Check localStorage is enabled in browser
- [ ] Verify no browser extensions blocking localStorage

## Portfolio Optimization Checklist

### GitHub Repository
- [ ] README.md is comprehensive and up-to-date
- [ ] Product Roadmap section included
- [ ] Screenshots/GIFs added to README (optional but recommended)
- [ ] LICENSE file present
- [ ] `.gitignore` includes `.env` files
- [ ] Repository description set
- [ ] Topics/tags added (react, firebase, dashboard, analytics, tailwind, vite)

### Production Site
- [ ] Custom domain/subdomain configured
- [ ] SSL certificate active (HTTPS)
- [ ] Demo credentials provided in README
- [ ] Site loads quickly (< 3 seconds)
- [ ] No console errors
- [ ] Professional appearance

### Job Application Materials
- [ ] Live demo link: `https://aiproductanalytics.smart8.co.uk`
- [ ] GitHub repo link: `https://github.com/lucasvalenca1/ai_analytics`
- [ ] Project description written for CV/portfolio
- [ ] Screenshots prepared for portfolio site
- [ ] Talking points prepared:
  - Built MVP in X days
  - Full-stack: React + Firebase
  - Responsive design
  - Production-ready deployment
  - Strategic product roadmap

## Next Steps After Deployment

### Phase 2 Planning (Optional)
- [ ] Gather feedback from portfolio viewers
- [ ] Plan Analytics page implementation
- [ ] Plan Users page implementation
- [ ] Plan Reports page implementation
- [ ] Consider Python backend integration

### Maintenance
- [ ] Monitor Firebase usage (free tier limits)
- [ ] Check for dependency updates monthly
- [ ] Test site monthly to ensure uptime
- [ ] Update portfolio with any enhancements

---

## Quick Reference Links

- **Production Site**: https://aiproductanalytics.smart8.co.uk
- **GitHub Repo**: https://github.com/lucasvalenca1/ai_analytics
- **Firebase Console**: https://console.firebase.google.com/project/aianalytics25lv45
- **Hostinger hPanel**: https://hpanel.hostinger.com

## Demo Credentials

For testing purposes:
- **Email**: demo@example.com
- **Password**: demo123456

---

**Last Updated**: November 2025
**Version**: 1.0 (MVP)

✅ **Deployment Complete!** Your analytics dashboard is live!
