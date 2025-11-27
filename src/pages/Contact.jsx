import React from 'react';
import Navbar from '../components/navbar.jsx';
import CompanyAddress from '../components/CompanyAddress';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';

const Contact = () => {
  return (
    <div>
      <Navbar isDark={true} />
      <section className="contact-form">
        <div className="container">
          <div className="form-wrapper">
            <CompanyAddress />
            <ContactForm />
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Contact;
