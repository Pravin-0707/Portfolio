# 🌟 Pravin Raj S - Portfolio

<div align="center">

![Portfolio Banner](https://img.shields.io/badge/Portfolio-Neon_Purple-8B5CF6?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3.5-06B6D4?style=for-the-badge&logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-10.16.4-FF0055?style=for-the-badge&logo=framer)

**A modern, neon-themed developer portfolio showcasing data analytics and full-stack development expertise**

[Live Demo](#) • [Report Bug](https://github.com/Pravin-0707/portfolio/issues) • [Request Feature](https://github.com/Pravin-0707/portfolio/issues)

</div>

---

## 📸 Preview

<div align="center">
  <img src="https://via.placeholder.com/800x400/0a0118/8B5CF6?text=Portfolio+Preview" alt="Portfolio Preview" width="100%">
</div>

---

## ✨ Features

### 🎨 **Design**
- 🌙 **Dark Neon Purple Theme** - Eye-catching gradient design
- 💎 **Glassmorphism UI** - Modern frosted glass effects
- ✨ **Smooth Animations** - Powered by Framer Motion
- 📱 **Fully Responsive** - Perfect on all devices
- 🎭 **Interactive Elements** - Hover effects and transitions

### 🚀 **Sections**
- 🏠 **Hero** - Typewriter effect with floating 3D avatar
- 👤 **About** - Professional summary, education & certifications
- 💼 **Experience** - Technical expertise with glowing cards
- 🛠️ **Tech Stack** - Interactive orbiting technology icons
- 📂 **Projects** - Featured work with impact metrics
- 📧 **Contact** - Social links with glow effects

### 🎯 **Highlights**
- ⚡ **One-File Content Management** - Easy updates via `src/data/portfolio.js`
- 🎨 **Custom Scrollbar** - Neon purple themed
- 🔄 **Orbit Animation** - 16 rotating tech icons
- 💬 **Click-to-Show** - Tech names on icon click
- 🎪 **Stagger Animations** - Sequential element reveals

---

## 🛠️ Tech Stack

<div align="center">

| Category | Technologies |
|----------|-------------|
| **Frontend** | React.js, JavaScript, HTML5, CSS3 |
| **Styling** | Tailwind CSS, Custom CSS |
| **Animation** | Framer Motion |
| **Icons** | React Icons |
| **Build Tool** | React Scripts |

</div>

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/Pravin-0707/portfolio.git

# Navigate to project directory
cd portfolio

# Install dependencies
npm install

# Start development server
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
```

---

## 📝 Easy Content Updates

All portfolio content is centralized in **ONE FILE** for easy maintenance:

```
src/data/portfolio.js
```

### Update Personal Info
```javascript
export const personalInfo = {
  name: 'Your Name',
  email: 'your@email.com',
  phone: '+91 1234567890',
  // ... more fields
};
```

### Add Certifications
```javascript
export const certifications = [
  'AWS Cloud Practitioner',
  'New Certification', // ← Just add here!
];
```

### Add Projects
```javascript
export const projects = [
  {
    title: 'New Project',
    description: 'Project description',
    tech: ['React', 'Python'],
    // ... more fields
  }
];
```

📖 **Full Guide**: See [HOW-TO-UPDATE.md](HOW-TO-UPDATE.md)

---

## 📂 Project Structure

```
Portfolio-Pravin/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── AboutSection.jsx
│   │   ├── WorkExperience.jsx
│   │   ├── OrbitSection.jsx
│   │   ├── FeaturedProjects.jsx
│   │   ├── ContactSection.jsx
│   │   └── GlowCard.jsx
│   ├── data/
│   │   └── portfolio.js          # ← Update content here
│   ├── utils/
│   │   └── animations.js
│   ├── styles/
│   │   └── App.css
│   └── App.jsx
├── tailwind.config.js
├── package.json
└── README.md
```

---

## 🎨 Color Palette

```css
Background:     #0a0118  /* Deep Purple */
Primary:        #8B5CF6  /* Neon Purple */
Secondary:      #7C3AED  /* Dark Purple */
Accent:         #A78BFA  /* Light Purple */
Text:           #FFFFFF  /* White */
```

---

## 🌟 Key Components

### 1. **Hero Section**
- Typewriter animation cycling through roles
- 3D floating avatar with neon glow
- Gradient text effects
- CTA buttons

### 2. **Orbit Animation**
- 16 tech icons rotating in circle
- Click to display tech name
- Hover for tooltip
- Smooth continuous rotation

### 3. **Glassmorphism Cards**
- Backdrop blur effects
- Hover glow animations
- Border gradients
- Scale transitions

### 4. **Featured Projects**
- Alternating left/right layout
- Impact badges
- Tech stack tags
- Glowing images on hover

---

## 📱 Responsive Design

- **Mobile**: < 768px - Single column, stacked layout
- **Tablet**: 768px - 1024px - 2 column grid
- **Desktop**: > 1024px - Full multi-column layout

---

## 🎯 Performance

- ⚡ Fast load times
- 🎨 Optimized animations
- 📦 Code splitting
- 🖼️ Lazy loading images

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👤 About Me

**Pravin Raj S**  
Junior Data Analyst | Full-Stack Developer

- 📧 Email: pravinraj1025@gmail.com
- 📱 Phone: +91 8946025210
- 💼 LinkedIn: [pravin-raj-s](https://www.linkedin.com/in/pravin-raj-s-75098727a)
- 🐙 GitHub: [Pravin-0707](https://github.com/Pravin-0707)
- 📍 Location: Coimbatore, India

---

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - UI Library
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Framer Motion](https://www.framer.com/motion/) - Animations
- [React Icons](https://react-icons.github.io/react-icons/) - Icon Library
- [Unsplash](https://unsplash.com/) - Project Images

---

<div align="center">

### ⭐ Star this repo if you like it!

**Made with 💜 by Pravin Raj S**

![Visitors](https://visitor-badge.laobi.icu/badge?page_id=Pravin-0707.portfolio)

</div>
