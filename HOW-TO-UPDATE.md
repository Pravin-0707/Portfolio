# 📝 How to Update Your Portfolio - Easy Guide

All your portfolio content is now centralized in **ONE FILE** for easy updates!

## 📍 Location
```
src/data/portfolio.js
```

---

## 🔧 How to Update Each Section

### 1️⃣ **Personal Information**
```javascript
export const personalInfo = {
  name: 'Your Name',              // Change your name
  title: 'Your Title',            // Change your job title
  location: 'Your City, Country', // Change location
  email: 'your@email.com',        // Change email
  phone: '+91 1234567890',        // Change phone
  linkedin: 'https://...',        // Change LinkedIn URL
  github: 'https://...',          // Change GitHub URL
  profileImage: '/your-image.jpg' // Change profile image path
};
```

---

### 2️⃣ **Typing Animation Roles**
```javascript
export const roles = [
  'Data Analyst',        // Add/remove/edit roles
  'Full-Stack Developer',
  'React Specialist',
  'Python Developer'
];
```

---

### 3️⃣ **Professional Summary**
```javascript
export const professionalSummary = `
Write your professional summary here.
This appears in Hero and About sections.
`;
```

---

### 4️⃣ **Education**
```javascript
export const education = {
  degree: 'Your Degree Name',
  institution: 'Your College/University',
  cgpa: '8.5',                    // Your CGPA
  year: 'Expected 2027',          // Graduation year
  coursework: ['Course 1', 'Course 2', 'Course 3']
};
```

---

### 5️⃣ **Add/Remove Certifications**
```javascript
export const certifications = [
  'Certification 1',
  'Certification 2',
  'Certification 3',
  // Add more certifications here
  'New Certification',  // ← Just add a new line!
];
```

**To Remove**: Delete the line  
**To Add**: Add a new line with certification name

---

### 6️⃣ **Technical Experience**
```javascript
export const technicalExperience = [
  {
    icon: 'FaChartLine',          // Icon name (see icon list below)
    title: 'Experience Title',
    company: 'Tech Stack',
    description: 'What you did and achieved',
    color: 'from-purple-400 to-purple-600'  // Gradient color
  },
  // Add more experiences here
];
```

**Available Icons**: `FaChartLine`, `FaCode`, `FaDatabase`, `FaBriefcase`

---

### 7️⃣ **Tech Stack (Orbit Section)**
```javascript
export const techStack = [
  { icon: 'FaPython', color: '#3776AB', name: 'Python' },
  { icon: 'FaReact', color: '#61DAFB', name: 'React' },
  // Add more technologies here
  { icon: 'FaDocker', color: '#2496ED', name: 'Docker' },  // ← New tech!
];
```

**To Add New Tech**:
1. Add the line with icon name, color, and display name
2. Import the icon in `OrbitSection.jsx` if it's a new icon

---

### 8️⃣ **Projects**
```javascript
export const projects = [
  {
    title: 'Project Name',
    description: 'Detailed project description with achievements',
    impact: '15% efficiency',     // Optional impact badge
    tech: ['React', 'Python', 'SQL'],  // Tech stack array
    image: 'https://image-url.com',    // Project image URL
    github: 'https://github.com/...',  // GitHub link
    live: 'https://live-demo.com'      // Live demo link
  },
  // Add more projects here
];
```

**To Add New Project**: Copy the entire block and modify values

---

### 9️⃣ **Social Links**
```javascript
export const socialLinks = [
  { icon: 'FaLinkedin', href: 'https://...', label: 'LinkedIn' },
  { icon: 'FaGithub', href: 'https://...', label: 'GitHub' },
  // Add more social links
  { icon: 'FaTwitter', href: 'https://...', label: 'Twitter' },  // ← New!
];
```

---

## 🎨 Color Customization

### Gradient Colors (for experience cards)
```javascript
'from-purple-400 to-purple-600'  // Light purple
'from-purple-500 to-purple-700'  // Medium purple
'from-purple-600 to-purple-800'  // Dark purple
```

---

## 📋 Quick Checklist

- [ ] Update personal information
- [ ] Add/update certifications
- [ ] Update education details
- [ ] Add new projects
- [ ] Update tech stack
- [ ] Update social links
- [ ] Change professional summary
- [ ] Update typing animation roles

---

## 🚀 After Making Changes

1. Save the file: `src/data/portfolio.js`
2. The changes will appear automatically (hot reload)
3. No need to touch any component files!

---

## 💡 Pro Tips

✅ **Keep descriptions concise** - 1-2 sentences max  
✅ **Use measurable achievements** - "Reduced by 15%", "Processed 1,000+ records"  
✅ **Update regularly** - Add new projects and certifications as you complete them  
✅ **Use high-quality images** - For projects, use 800px+ width images  
✅ **Test links** - Make sure GitHub and live demo links work  

---

## 🆘 Need Help?

**Common Issues**:
- **New icon not showing?** → Import it in the component's iconMap
- **Image not loading?** → Check the image path/URL
- **Layout broken?** → Check for missing commas in arrays

---

**That's it! All updates happen in ONE file: `src/data/portfolio.js`** 🎉
