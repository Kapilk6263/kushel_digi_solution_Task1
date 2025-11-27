import styles from "./HeroSection.module.css";
import bg from "../assets/laptop_image.jpg";
import laptop from "../assets/laptop2.png";
// import tool1 from "../assets/Vector.png";
import { FiArrowUpRight } from "react-icons/fi";



export default function Hero() {
  return (
    <>
    <section 
      className={styles.hero}
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className={styles.overlay}></div>

      <div className={styles.content}>
        <div className={styles.rating}>
         
          <span>⭐⭐⭐⭐⭐4.8 (80+ Reviews)</span>
        </div>

        <h1>
          Crafting exceptional
          <div>ecommerce <span className={styles.highlight}> experiences</span></div>
          
        </h1>

        <p className={styles.subText}>
          Partner with our real people agency for shopify and bigcommerce solution
        </p>

        <div className={styles.imageWrap}>
          {/* <img className={styles.toolLeft} src={bg} alt="" /> */}
          <img className={styles.laptop} src={laptop} alt="Laptop" /> 
          {/* <img className={styles.toolRight} src={tool1} alt="" /> */}
        </div>

      </div>

      
    </section>
    <section className={styles.container}>
      
      <p className={styles.tag}>
        🔹 Plan it.  Design it.  Build it.  Get found.  Make them buy.
      </p>

      <h2 className={styles.heading}>
        Revolutionize Your E-Commerce With Expert Consulting And Redesigned
        Websites That Will <span className={styles.highlight}>Grow Your Business</span>
      </h2>

      <p className={styles.text}>
        Is Your Website Working Hard For You? A Good Website Or E-Commerce Site Is Only 
        As Good As Its Conversion Rate. No Matter What Your Business Is, Your Website 
        Should Be Selling For You. Whether Driving Customers Through A Checkout 
        Process Or Getting Them To Fill Out A Lead Form, It’s All About Converting 
        Browsers Into Buyers.
      </p>

      <p className={styles.text}>
        The Days Of Simple Brochure Sites Are Gone. It Is Time To Increase Conversion 
        Rates And Generate More Leads. We Provide Website Design, Search Engine 
        Optimization And Conversion Optimization Services To Companies Of Any Size.
      </p>

      <div className={styles.btnGroup}>
        <button className={styles.primaryBtn}>Contact Us <FiArrowUpRight />
</button>
        <button className={styles.outlineBtn}>Our Portfolio <FiArrowUpRight />
</button>
      </div>

    </section>
    </>
  );
}
