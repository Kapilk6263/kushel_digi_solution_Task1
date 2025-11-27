import React from 'react'
import styles from "./Footer.module.css";
import logo from "../assets/logo.png"

const Footer = () => {
  return (
    <div>
      <footer className={styles.site_foter}>
        <div className={styles.div1} >
          <img src={logo} alt="KDS" className={styles.logo}/>
          <p>Home Address: First Floor, D242, F-32B, Sector 63 Rd, Noida, 201301 Uttar Pradesh</p>
          <p>Phone: +1-585-566-2070</p>
          <p>Email: info@kusheldigi.com</p>
        </div>
        <div className={styles.div1}>
          <h4>Quick Links</h4>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Service</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#contact">Contact Us</a>
        </div>
        <div className={styles.div1}>
          <h4>Our Services</h4>
          <a href="#services">Digital Transformation</a>
          <a href="#services">Store Design &amp; Development</a>
          <a href="#services">Platform Migration</a>
          <a href="#services">Custom Tech Stack</a>
          <a href="#services">Third Party Integration</a>
          <a href="#services">App Development</a>
        </div>
        <div className={styles.div1}>
          <h4>Company</h4>
          <a href="#!">Terms &amp; Conditions</a>
          <a href="#!">Privacy Policy</a>
          <a href="#!">Refund Policy</a>
          <a href="#!">NDA Policy</a>
        </div>
      </footer>
    </div>
  )
}

export default Footer
