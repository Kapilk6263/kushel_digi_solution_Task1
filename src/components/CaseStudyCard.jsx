import React from "react";
import styles from "./CaseStudyCard.module.css";

const CaseStudyCard = ({ title, tag, stats, image }) => {
  return (
    <>
    <h1 style={{textAlign:"center"}}>Building The Best Of E-Commerce</h1>
    <h3 style={{textAlign:"center"}}>See What we’ve achieved for brands like yours</h3>
    <div className={styles.caseStudyContainer}>
        
      <div className={styles.left}>
        <h2 className={styles.title}>{title}</h2>

        <span className={styles.tag}>{tag}</span>

        <div className={styles.stats}>
          {stats.map((item, index) => (
            <div key={index} className={styles.stat}>
              <h3>{item.value}</h3>
              <p>{item.label}</p>
              {index !== stats.length - 1 && <div className={styles.divider} />}
            </div>
          ))}
        </div>

        <button className={styles.button}>
          VIEW CASE STUDY →
        </button>
      </div>

      <div className={styles.right}>
        <img src={image} alt="Case Study" />
      </div>
    </div>
    </>
  );
};

export default CaseStudyCard;
