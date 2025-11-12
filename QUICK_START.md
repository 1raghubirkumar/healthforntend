# Quick Start Guide - Vanilla JS Frontend

## 🚀 Getting Started in 3 Steps

### Step 1: Start Backend
```bash
cd backend
npm run dev
```
Backend should run on `http://localhost:4000`

### Step 2: Start Frontend Server
```bash
# Option A: Python
cd frontend
python -m http.server 8000

# Option B: Node.js
npx http-server frontend -p 8000

# Option C: PHP
php -S localhost:8000 -t frontend
```

### Step 3: Open in Browser
Visit: `http://localhost:8000/pages/index.html`

## 📄 Available Pages

### Public Pages
- **Home**: `pages/index.html`
- **Login**: `pages/login.html`
- **Register Patient**: `pages/register-patient.html`
- **Register Doctor**: `pages/register-doctor.html`
- **Register Hospital**: `pages/register-hospital.html`

### Dashboards (Require Login)
- **Patient**: `pages/patient/dashboard.html`
- **Doctor**: `pages/doctor/dashboard.html`
- **Hospital**: `pages/hospital/dashboard.html`

## 🎨 Design Features

✅ Frosted glass cards with blur effects
✅ Blue/cyan/purple holographic theme
✅ Three.js animated particle background
✅ Smooth transitions and hover effects
✅ Fully responsive (mobile, tablet, desktop)
✅ Neon glow effects
✅ Holographic borders

## 🔧 Configuration

### Change API URL
Edit any HTML file and add before other scripts:
```html
<script>
  window.API_BASE_URL = 'http://your-backend-url:4000/api/v1';
</script>
```

### Customize Colors
Edit `assets/css/theme.css` - all colors are CSS variables

## 🐛 Troubleshooting

**White Screen?**
- Open browser console (F12)
- Check for JavaScript errors
- Verify Three.js CDN loads

**API Not Working?**
- Check backend is running
- Verify API_BASE_URL is correct
- Check CORS settings in backend

**Styling Broken?**
- Clear browser cache
- Check CSS file paths
- Verify all CSS files load

## 📱 Test on Mobile

1. Find your local IP: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
2. Access from mobile: `http://YOUR_IP:8000/pages/index.html`
3. Or use browser dev tools mobile emulation

## ✨ Next Steps

1. Test registration flows
2. Test login for each role
3. Explore dashboards
4. Customize colors/effects as needed

Enjoy your futuristic healthcare platform! 🚀

