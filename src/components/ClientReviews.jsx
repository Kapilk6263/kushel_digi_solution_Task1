import React from "react";
import styles from "./ClientReviews.module.css";

const ClientReviews = ({ reviews, highlight }) => {
  return (
    <section className={styles.wrapper}>
      <h2 className={styles.title}>
        Hear from our <span className={styles.highlight}>{highlight}</span> Clients
      </h2>
      <p className={styles.subtitle}>We have Worked With Amazing Business</p>

      <div className={styles.grid}>
        {reviews.map((review, index) => (
          <div key={index} className={styles.card}>
            <img src={review.logo} alt={review.name} className={styles.logo} />

            <p className={styles.text}>{review.text}</p>

            <div className={styles.author}>
              <h4>{review.name}</h4>
              <span>{review.role}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ClientReviews;
