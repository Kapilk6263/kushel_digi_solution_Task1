import React from "react";
import styles from "./WhyUs.module.css";

const WhyUs = ({ features, titleHighlight }) => {
  return (
    <section className={styles.wrapper}>
      
      <h2 className={styles.title}>
        Discover why <span className={styles.highlight}>{titleHighlight}</span> Stands Out
      </h2>
      <p className={styles.subtitle}>
        Discover why {titleHighlight} stands out with innovative strategies and personalized service
      </p>

     
      <div className={styles.grid}>
        {features.map((feature, index) => (
          <div key={index} className={styles.card}>
            <img src={feature.icon} alt={feature.title} className={styles.icon} />
            <h3 className={styles.featureTitle}>{feature.title}</h3>
            <p className={styles.description}>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyUs;
