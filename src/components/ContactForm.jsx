import React from "react";
import styles from "./ContactForm.module.css";

const ContactForm = () => {
  return (
    <section className={styles.wrapper}>
      <div className={styles.container}>

        {/* Left Side Info */}
        <div className={styles.left}>
          <h2>Ready to Build Next-Level Custom Digital Solutions?</h2>
          <p>Please fill in the form and let's chat to understand how we can help you better</p>

          <div className={styles.callBox}>
            <p>Call Us</p>
            <h3>+1-585-566-2070</h3>
            <span>UNITED STATES</span>
          </div>
        </div>

        {/* Right Form Side */}
        <form className={styles.form}>
          <h3 className={styles.formTitle}>Get Answers to your Questions</h3>

          <div className={styles.row}>
            <input type="text" placeholder="First name*" required />
            <input type="text" placeholder="Last name*" required />
          </div>

          <div className={styles.row}>
            <div className={styles.phoneField}>
              <select>
                <option>🇺🇸 +1</option>
                <option>🇮🇳 +91</option>
                <option>🇬🇧 +44</option>
              </select>
            </div>
            <input type="text" placeholder="Phone*" required />
          </div>

          <input type="email" placeholder="Business email*" required />

          <select>
            <option>Services*</option>
            <option>Web Development</option>
            <option>Mobile App Development</option>
            <option>UI/UX Design</option>
            <option>Digital Marketing</option>
          </select>

          <textarea placeholder="Message*" rows="4"></textarea>

          <button className={styles.submitBtn}>
            let’s connect →
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
