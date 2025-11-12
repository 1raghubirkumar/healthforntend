# Health Sync - Vanilla JS Frontend

## 🎨 Futuristic Frosted Glass UI Theme

This is a complete redesign of the Health Sync frontend using **plain HTML, CSS, and JavaScript** with **Three.js** for immersive backgrounds.

## 📁 File Structure

```
frontend/
├── assets/
│   ├── css/
│   │   ├── theme.css              # Design system & variables
│   │   ├── glass-components.css   # Glass morphism components
│   │   ├── animations.css         # Transitions & effects
│   │   └── responsive.css         # Mobile/tablet styles
│   └── js/
│       ├── three-background.js    # Three.js particle system
│       ├── auth.js               # Authentication module
│       ├── app.js                # Main app logic
│       └── utils.js              # Helper functions
├── pages/
│   ├── index.html                # Home/Landing page
│   ├── login.html               # Login (all roles)
│   ├── register-patient.html    # Patient registration
│   ├── register-doctor.html     # Doctor registration
│   ├── register-hospital.html   # Hospital registration
│   ├── patient/
│   │   └── dashboard.html        # Patient dashboard
│   ├── doctor/
│   │   └── dashboard.html       # Doctor dashboard
│   └── hospital/
│       └── dashboard.html        # Hospital dashboard
└── components/
    ├── navbar.html              # Navigation bar
    └── sidebar.html             # Sidebar navigation
```

## 🎨 Design Features

### Color Palette
- **Primary Cyan**: `#00D4FF`
- **Secondary Blue**: `#0066FF`
- **Accent Purple**: `#7B2CBF`
- **Glass Background**: `rgba(255, 255, 255, 0.1)` with blur

### Components
- **Glass Cards**: Frosted glass with hover effects
- **Glass Buttons**: With ripple and glow effects
- **Glass Inputs**: Styled form inputs
- **Holographic Borders**: Animated gradient borders
- **Neon Glows**: Cyan/blue/purple glow effects

### Three.js Background
- 2000+ animated particles
- 3 floating holographic orbs
- Smooth, performance-optimized animations

## 🚀 Getting Started

### Option 1: Direct File Access
Simply open any HTML file in your browser:
```bash
# Open in browser
open frontend/pages/index.html
```

### Option 2: Local Server (Recommended)
Use a simple HTTP server:
```bash
# Python
cd frontend
python -m http.server 8000

# Node.js (http-server)
npx http-server frontend -p 8000

# PHP
php -S localhost:8000 -t frontend
```

Then visit: `http://localhost:8000/pages/index.html`

## 🔌 API Configuration

Update the API base URL in `assets/js/auth.js`:
```javascript
window.auth = {
  apiBase: 'http://localhost:4000/api/v1', // Change this
  // ...
}
```

Or set it globally:
```html
<script>
  window.API_BASE_URL = 'http://localhost:4000/api/v1';
</script>
```

## 📱 Responsive Design

- **Mobile**: < 640px
- **Tablet**: 640px - 1023px
- **Desktop**: >= 1024px
- **Large**: >= 1280px

All components are fully responsive with mobile-first approach.

## 🎯 Key Features

1. **No Frameworks**: Pure HTML, CSS, JavaScript
2. **Three.js Background**: Immersive particle system
3. **Glass Morphism**: Modern frosted glass UI
4. **Smooth Animations**: CSS transitions and keyframes
5. **Responsive**: Works on all devices
6. **API Ready**: Connects to existing backend

## 🔧 Customization

### Change Colors
Edit `assets/css/theme.css`:
```css
:root {
  --primary-cyan: #00D4FF;  /* Change this */
  --secondary-blue: #0066FF;
  /* ... */
}
```

### Adjust Glass Effect
Edit `assets/css/glass-components.css`:
```css
.glass-card {
  background: rgba(255, 255, 255, 0.1); /* Adjust opacity */
  backdrop-filter: blur(20px);          /* Adjust blur */
}
```

### Modify Three.js Background
Edit `assets/js/three-background.js`:
```javascript
const particleCount = 2000; // Change particle count
// ...
```

## 📝 Pages Created

✅ **Home/Landing** (`pages/index.html`)
✅ **Login** (`pages/login.html`)
✅ **Register Patient** (`pages/register-patient.html`)
✅ **Register Doctor** (`pages/register-doctor.html`)
✅ **Register Hospital** (`pages/register-hospital.html`)
✅ **Patient Dashboard** (`pages/patient/dashboard.html`)
✅ **Doctor Dashboard** (`pages/doctor/dashboard.html`)
✅ **Hospital Dashboard** (`pages/hospital/dashboard.html`)

## 🎨 Design System

All design tokens are in `assets/css/theme.css`:
- Colors
- Spacing
- Typography
- Glass effects
- Neon glows
- Transitions

## 🔐 Authentication

The `auth.js` module handles:
- Login
- Registration (Patient/Doctor/Hospital)
- Token management
- Auto-redirect based on role

## 📦 Dependencies

- **Three.js**: CDN (r128) - for background animation
- No other dependencies required!

## 🐛 Troubleshooting

### White Screen
- Check browser console for errors
- Ensure Three.js CDN loads
- Verify CSS files are linked correctly

### API Errors
- Check `API_BASE_URL` is correct
- Ensure backend is running
- Check CORS settings

### Styling Issues
- Clear browser cache
- Check CSS file paths
- Verify CSS variables are loaded

## 🚧 Next Steps

To complete the redesign:
1. Add remaining feature pages (appointments, records, etc.)
2. Integrate with backend API endpoints
3. Add data fetching and state management
4. Create reusable component library

## 📝 Notes

- This is a parallel implementation alongside the React version
- All pages use the same design system
- Components are reusable and consistent
- Code is beginner-friendly with comments

