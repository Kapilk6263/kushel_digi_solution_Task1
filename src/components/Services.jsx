import styles from "./Services.module.css";
import services from "../data/service";
import { FiArrowUpRight } from "react-icons/fi";

export default function Services() {
  return (
    <section className={styles.container}>
      <h2 className={styles.heading}>
        Our <span className={styles.highlight}>Services</span>
      </h2>

      <p className={styles.subText}>
        We build exceptional ecommerce stores for ambitious mid-market brands and enterprises that accelerate conversions. We are widely regarded as the best commerce transformation company.
      </p>

      <div className={styles.grid}>
        {services.map((service) => (
          <div key={service.id} className={styles.card}>
            <div className={styles.topRow}>
              <img src={service.icon} alt="" className={styles.icon} />
              <span className={styles.number}>{service.id}</span>
            </div>

            <h3 className={styles.title}>{service.title}</h3>

            <ul className={styles.list}>
              {service.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <button className={styles.cta}>Start Your Project <FiArrowUpRight /></button>
    </section>
  );
}
