# Design System Documentation

## 🎨 Color Palette

### Primary Colors
```css
--primary-cyan: #00D4FF      /* Main accent color */
--primary-cyan-dark: #00B8E6
--primary-cyan-light: #33DDFF

--secondary-blue: #0066FF     /* Secondary accent */
--secondary-blue-dark: #0052CC
--secondary-blue-light: #3385FF

--accent-purple: #7B2CBF      /* Holographic accent */
--accent-purple-dark: #6A1FA8
--accent-purple-light: #9D4EDD
```

### Glass Effects
```css
--glass-bg: rgba(255, 255, 255, 0.1)           /* Base glass */
--glass-bg-hover: rgba(255, 255, 255, 0.15)    /* Hover state */
--glass-border: rgba(255, 255, 255, 0.2)       /* Border */
--glass-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37) /* Shadow */
```

### Neon Glows
```css
--glow-cyan: 0 0 20px rgba(0, 212, 255, 0.5)
--glow-blue: 0 0 20px rgba(0, 102, 255, 0.5)
--glow-purple: 0 0 20px rgba(123, 44, 191, 0.5)
--glow-strong: 0 0 40px rgba(0, 212, 255, 0.8)
```

## 🧩 Components

### Glass Card
```html
<div class="glass-card">
  <!-- Content -->
</div>
```
- Frosted glass background
- Hover lift effect
- Neon glow on hover

### Glass Button
```html
<button class="glass-btn glass-btn-primary">
  Click Me
</button>
```
- Ripple effect on click
- Glow on hover
- Primary variant with gradient

### Glass Input
```html
<input type="text" class="glass-input" placeholder="Enter text">
```
- Glass background
- Cyan glow on focus
- Smooth transitions

### Glass Panel
```html
<div class="glass-panel">
  <!-- Large content area -->
</div>
```
- Larger glass container
- Holographic border on hover

## 🎬 Animations

### Page Transitions
- `fadeInUp` - Fade in from bottom
- `slideInLeft` - Slide from left
- `slideInRight` - Slide from right
- `scaleIn` - Scale from 0.9 to 1

### Hover Effects
- `hover-lift` - Lift on hover
- `pulse-glow` - Pulsing glow
- `shimmer` - Shimmer effect

### Stagger Children
```html
<div class="stagger-children">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>
```
Children animate in sequence with delays

## 📐 Spacing System

```css
--spacing-xs: 0.5rem   /* 8px */
--spacing-sm: 1rem     /* 16px */
--spacing-md: 1.5rem    /* 24px */
--spacing-lg: 2rem      /* 32px */
--spacing-xl: 3rem      /* 48px */
```

## 🔤 Typography

### Fonts
- **Primary**: 'Inter' - Clean, modern sans-serif
- **Display**: 'Orbitron' - Futuristic for headings

### Sizes
```css
h1: 3rem      /* 48px */
h2: 2.5rem    /* 40px */
h3: 2rem      /* 32px */
h4: 1.5rem    /* 24px */
```

### Text Effects
- `.text-gradient` - Gradient text (cyan → blue → purple)
- `.glow-text` - Text with cyan glow

## 🎯 Usage Examples

### Card with Hover
```html
<div class="glass-card hover-lift">
  <h3>Title</h3>
  <p>Content</p>
</div>
```

### Button with Ripple
```html
<button class="glass-btn glass-btn-primary ripple">
  Submit
</button>
```

### Input with Validation
```html
<div>
  <label>Email</label>
  <input type="email" class="glass-input">
  <span class="error-message">Error text</span>
</div>
```

## 🎨 Customization Guide

### Change Theme Colors
Edit `assets/css/theme.css`:
```css
:root {
  --primary-cyan: #YOUR_COLOR;
  /* Update other colors */
}
```

### Adjust Glass Opacity
```css
.glass-card {
  background: rgba(255, 255, 255, 0.15); /* More opaque */
}
```

### Modify Glow Intensity
```css
--glow-cyan: 0 0 30px rgba(0, 212, 255, 0.7); /* Stronger */
```

## 📱 Responsive Breakpoints

- Mobile: Default (< 640px)
- Tablet: 640px - 1023px
- Desktop: >= 1024px
- Large: >= 1280px

All components automatically adapt!

