import React from "react";
import styles from "./TechCards.module.css";

const TechCards = ({ items }) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.headingWrapper}>
        <h4 className={styles.subHeading}>Technologies We Use</h4>
        <h2 className={styles.heading}>Building Tech-Driven Ecommerce Stores</h2>
      </div>

      <div className={styles.cardContainer}>
        {items.map((tech, index) => (
          <div key={index} className={styles.card}>
            <img src={tech.logo} alt={tech.name} className={styles.logo} />
            <h3 className={styles.title}>{tech.name}</h3>
            <p className={styles.description}>{tech.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechCards;
