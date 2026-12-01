import { Link } from "react-router-dom";

function About() {
  return (
    <main className="about-page">

      <section className="about-hero">
        <p className="section-label">THE STORY BEHIND THE BRAND</p>
        <h1>BUILT ON<br />IDENTITY.</h1>

        <p>
          THREADLINE is built around the idea that clothing is more
          than what you wear. It's how you express yourself without
          needing to say a word.
        </p>
      </section>

      <section className="about-image">
        <img
          src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1600"
          alt="Streetwear fashion editorial"
        />
      </section>

      <section className="about-story">
        <div className="about-story-heading">
          <p className="section-label">OUR PHILOSOPHY</p>
          <h2>SIMPLICITY.<br />PURPOSE.<br />IDENTITY.</h2>
        </div>

        <div className="about-story-text">
          <p>
            We believe good style doesn't need to be loud. It needs to
            be intentional. Every piece should feel natural, comfortable
            and confident.
          </p>

          <p>
            THREADLINE takes inspiration from modern streetwear,
            everyday culture and individual expression. Our goal is to
            create pieces that fit into your lifestyle, not dictate it.
          </p>

          <p>
            We are building a brand for people who appreciate the details,
            value simplicity and aren't afraid to be themselves.
          </p>
        </div>
      </section>

      <section className="about-values">
        <div className="value-card">
          <span>01</span>
          <h3>AUTHENTICITY</h3>
          <p>Stay true to who you are.</p>
        </div>

        <div className="value-card">
          <span>02</span>
          <h3>SIMPLICITY</h3>
          <p>Less, but better.</p>
        </div>

        <div className="value-card">
          <span>03</span>
          <h3>INDIVIDUALITY</h3>
          <p>Your style. Your identity.</p>
        </div>
      </section>

      <section className="about-cta">
        <h2>FIND YOUR THREAD.</h2>

        <Link to="/shop" className="btn-primary">
          SHOP THREADLINE
        </Link>
      </section>

    </main>
  );
}

export default About;