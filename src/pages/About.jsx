import React from 'react';
import AboutSection from '../components/AboutSection';
import Navbar from '../components/navbar.jsx';

const About = () => {
  return (
    <div>
      <Navbar isDark={true} />
      <AboutSection />
    </div>
  );
};

export default About;
