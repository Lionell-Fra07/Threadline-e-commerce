import { motion } from "motion/react";
import Reveal from "../components/Reveal";
import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="home-page">

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-label">THREADLINE — COLLECTION 001</p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            WEAR YOUR
            <br />
            <span>IDENTITY.</span>
          </motion.h1>
                  <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            Everyday essentials. Elevated streetwear.
            Discover clothing designed for those who move differently.
          </motion.p>

          <div className="hero-buttons">
            <Link to="/shop" className="btn-primary">
              SHOP COLLECTION
            </Link>

            <Link to="/about" className="btn-secondary">
              OUR STORY
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <div className="hero-image-overlay">
            <span>NEW SEASON</span>
            <h2>01 / 26</h2>
          </div>
        </div>
      </section>

      {/* BRAND MESSAGE */}
      <section className="brand-message">
        <p>NOT JUST CLOTHING. A STATEMENT.</p>
      </section>

      {/* COLLECTIONS */}
      <section className="collections-section">
        <Reveal>
          <div className="section-heading">
            <div>
              <p className="section-label">EXPLORE THREADLINE</p>
              <h2>OUR COLLECTIONS</h2>
            </div>

            <Link to="/shop" className="text-link">
              VIEW ALL PRODUCTS →
            </Link>
          </div>
        </Reveal>
        <div className="collection-grid">

          {[
            {
              title: "ESSENTIAL TEES",
              description: "Everyday essentials",
              imageClass: "collection-tshirts",
              category: "T-Shirts",
            },
            {
              title: "HOODIES",
              description: "Comfort meets identity",
              imageClass: "collection-hoodies",
              category: "Hoodies",
            },
            {
              title: "OUTERWEAR",
              description: "Made to stand out",
              imageClass: "collection-jackets",
              category: "Jackets",
            },
          ].map((collection, index) => (
            <Reveal key={collection.title} delay={index * 0.15}>
              <Link
                to={`/shop?category=${collection.category}`}
                className="collection-card"
              >
                <motion.div
                  className={`collection-image ${collection.imageClass}`}
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.5 }}
                >
                  <span>0{index + 1}</span>

                  <motion.div
                    className="collection-hover-label"
                    initial={{ opacity: 0, y: 10 }}
                    whileHover={{ opacity: 1, y: 0 }}
                  >
                    EXPLORE COLLECTION →
                  </motion.div>
                </motion.div>

                <div className="collection-info">
                  <h3>{collection.title}</h3>
                  <p>{collection.description}</p>
                </div>
              </Link>
    </Reveal>
  ))}

</div>
      </section>

      {/* PROMOTIONAL SECTION */}
      <section className="promo-section">
        <div className="promo-content">
          <p className="section-label">THE THREADLINE STANDARD</p>
          <h2>LESS NOISE.<br />MORE IDENTITY.</h2>

          <p>
            We believe your style should speak before you do.
            Discover carefully designed pieces that fit your everyday life.
          </p>

          <Link to="/shop" className="btn-primary">
            EXPLORE THE STORE
          </Link>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="newsletter-section">
        <p className="section-label">STAY IN THE LOOP</p>
        <h2>GET THE LATEST FROM THREADLINE.</h2>
        <p>Be the first to hear about new collections and exclusive releases.</p>

        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="Enter your email address"
            required
          />
          <button type="submit">SUBSCRIBE</button>
        </form>

        <small>Newsletter functionality will be connected later.</small>
      </section>

    </main>
  );
}

export default Home;