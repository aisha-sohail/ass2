import React from 'react';
import { Link } from 'react-router-dom';

const AboutSection = () => {
  return (
    <section className="about">
      <div className="container">
        <h2 className='lg-heading text-black about-heading'>About Us</h2>
        <p className="text-gray">
         Our journey began with a simple idea: make travel easier and more meaningful.
What started as a small team of explorers has grown into a trusted travel service.
Today, we help hundreds of people discover new places with the same passion we started with.
We believe travel builds memories, connections, and new perspectives.
Every destination we offer is chosen with love, care, and experience.
        </p>
        <div className="about-wrapper">
          <div className="left">
            <ul>
              <li>We help people travel safely and comfortably.</li>
              <li>Our team creates easy and affordable travel plans.</li>
              <li>We work with trusted hotels, airlines, and guides.</li>
            </ul>
          </div>
        </div>

        <div className="cta-banner">
          <div className="cta-banner-left">
            <p className="cta-line">Reach us anytime.</p>
          </div>
          <div className="cta-banner-right">
            <Link to="/contact" className='btn-cta'>Contact Us</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
