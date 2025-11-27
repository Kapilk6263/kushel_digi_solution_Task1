import React, { useState } from "react";
import styles from "./ProcessTabs.module.css";


const ProcessTabs = ({ steps }) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className={styles.wrapper}>
      <h2 className={styles.title}>Our Process</h2>

      <div className={styles.container}>
        
       
        <div className={styles.sidebar}>
          {steps.map((step, index) => (
            <button
              key={index}
              className={`${styles.tabButton} ${
                activeTab === index ? styles.active : ""
              }`}
              onClick={() => setActiveTab(index)}
            >
              {step.title}
            </button>
          ))}
        </div>

       
        <div className={styles.contentArea}>
          <img src={steps[activeTab].icon || searchIcon} alt="" className={styles.icon}/>
          <h3 className={styles.contentTitle}>{steps[activeTab].title}</h3>
          <p className={styles.contentText}>{steps[activeTab].description}</p>
        </div>
      </div>
    </section>
  );
};

export default ProcessTabs;
