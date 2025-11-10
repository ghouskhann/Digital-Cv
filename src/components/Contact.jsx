import React, { useRef, useState } from "react";
import emailjs from "emailjs-com";

const Contact = () => {
  const form = useRef();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_qnpdpvi",    
        "template_my0zcnp",  
        form.current,
        "nDZunJ7Y0-FLi_WJ_"     
      )
      .then(
        (result) => {
          alert("Message sent successfully!");
          console.log(result.text);
          setLoading(false);
          e.target.reset();
        },
        (error) => {
          alert("Failed to send message, please try again.");
          console.error(error.text);
          setLoading(false);
        }
      );
  };

  return (
    <section id="contact" className="section fade-in">
      <h2>Contact Me</h2>
      <form ref={form} onSubmit={handleSubmit} className="contact-form">
        <input
          type="text"
          name="from_name"
          placeholder="Your Name"
          required
        />
        <input
          type="email"
          name="reply_to"
          placeholder="Your Email"
          required
        />
        <textarea
          name="message"
          placeholder="Your Message"
          rows="5"
          required
        ></textarea>
        <button type="submit" className="contact-btn" disabled={loading}>
          {loading ? "Sending..." : "Send Message"}
        </button>
      </form>
    </section>
  );
};

export default Contact;
