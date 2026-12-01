import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    // Frontend demonstration only
    console.log("Contact submission:", formData);

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  }

  return (
    <main className="contact-page">

      <section className="contact-header">
        <p className="section-label">WE'RE HERE TO HELP</p>
        <h1>GET IN<br />TOUCH.</h1>

        <p>
          Have a question about an order, a product or the brand?
          We'd love to hear from you.
        </p>
      </section>

      <section className="contact-layout">

        <div className="contact-information">
          <h2>CONTACT INFORMATION</h2>

          <div className="contact-info-item">
            <span>GENERAL ENQUIRIES</span>
            <p>hello@threadline.co.za</p>
          </div>

          <div className="contact-info-item">
            <span>LOCATION</span>
            <p>Cape Town, South Africa</p>
          </div>

          <div className="contact-info-item">
            <span>RESPONSE TIME</span>
            <p>We aim to respond within 1–2 business days.</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>

          {submitted && (
            <div className="form-success">
              Message submitted successfully!
            </div>
          )}

          <div className="form-row">
            <div className="form-group">
              <label>YOUR NAME</label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Full name"
              />
            </div>

            <div className="form-group">
              <label>EMAIL ADDRESS</label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Email address"
              />
            </div>
          </div>

          <div className="form-group">
            <label>SUBJECT</label>

            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              placeholder="What is this regarding?"
            />
          </div>

          <div className="form-group">
            <label>MESSAGE</label>

            <textarea
              name="message"
              rows="6"
              value={formData.message}
              onChange={handleChange}
              required
              placeholder="Write your message here..."
            />
          </div>

          <button className="contact-submit-btn" type="submit">
            SEND MESSAGE
          </button>

          <p className="form-note">
            This form is currently a frontend demo and does not send emails yet.
          </p>

        </form>

      </section>
    </main>
  );
}

export default Contact;
