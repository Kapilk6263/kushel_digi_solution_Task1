import styles from "./Navbar.module.css";
import logo from "../assets/logo.png"

export default function Navbar() {
  return (
    <header className={styles.navbar}>
       <img src={logo} alt="" className={styles.logo} />
      <nav>
        <ul className={styles.links}>
          <li className={styles.home}>Home</li>
          <li>About Us</li>
          <li>Service</li>
          <li>Portfolio</li>
        </ul>
      </nav>

      <button className={styles.btnOutline}>Contact Us</button>
    </header>
  );
}
