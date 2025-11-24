# 🚀 Setup Instructions

## Install Dependencies
```bash
npm install
```

## Run Development Server
```bash
npm start
```

## Build for Production
```bash
npm run build
```

---

## ✨ What's New

### Modern UI/UX Features
- **Glassmorphism Design** - Frosted glass effect cards
- **Gradient Borders** - Glowing animated borders
- **Smooth Animations** - Framer Motion transitions
- **Responsive Layout** - Mobile-first design
- **Tailwind CSS** - Utility-first styling

### Components
- ✅ Header (Fixed with backdrop blur)
- ✅ Home (Hero section with animated profile)
- ✅ Skills (Icon grid with hover effects)
- ✅ Projects (Card layout with glow)
- ✅ Contact (Form with glassmorphism)

### Design System
- **Colors**: Blue (#3b82f6) & Purple (#8b5cf6)
- **Font**: Poppins
- **Effects**: Backdrop blur, gradients, shadows
- **Animations**: Fade, slide, scale, rotate

---

## 🎨 Customization

### Update Your Info
1. **Home.jsx** - Change name, social links
2. **Skills.jsx** - Add/remove skills
3. **Projects.jsx** - Add your projects
4. **Contact.jsx** - Update contact details

### Change Colors
Edit `tailwind.config.js`:
```js
colors: {
  primary: '#your-color',
  accent: '#your-color',
}
```

### Add Images
Place images in `public/` folder and update:
```jsx
<img src="/your-image.jpg" alt="..." />
```

---

## 📦 Tech Stack
- React 18
- Tailwind CSS
- Framer Motion
- React Icons

Enjoy your modern portfolio! 🎉
