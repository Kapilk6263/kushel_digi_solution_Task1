import React from "react";
import styles from "./FeaturedClients.module.css";

const FeaturedClients = ({ clients }) => {
  return (
    <section className={styles.wrapper}>
      <h2 className={styles.title}>Featured Clients</h2>
      <p className={styles.subtitle}>
        We have Worked With Amazing Business
      </p>

      <div className={styles.grid}>
        {clients.map((client, index) => (
          <div key={index} className={styles.card}>
            <img src={client.logo} alt={client.name} className={styles.logo} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedClients;
