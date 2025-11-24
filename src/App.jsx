import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import WorkExperience from './components/WorkExperience';
import OrbitSection from './components/OrbitSection';
import FeaturedProjects from './components/FeaturedProjects';
import ContactSection from './components/ContactSection';
import './styles/App.css';

function App() {
  return (
    <div className="bg-[#0a0118] min-h-screen">
      <Navbar />
      <Hero />
      <AboutSection />
      <WorkExperience />
      <OrbitSection />
      <FeaturedProjects />
      <ContactSection />
    </div>
  );
}

export default App;
