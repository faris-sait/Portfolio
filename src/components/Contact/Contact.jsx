import { motion } from "framer-motion";
import SectionHeading from "../SectionHeading/SectionHeading";
import "./Contact.css";

export default function Contact() {
  return (
    <section id="contact">
      <div className="container">
        <SectionHeading number="05" title="Contact" />
        <motion.div
          className="contact-card"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="contact-card__title">
            Let's Connect{" "}
            <span className="contact-card__emoji">&#x2728;</span>
          </h3>
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <input
              type="text"
              placeholder="Name"
              className="contact-form__input"
            />
            <input
              type="email"
              placeholder="Email"
              className="contact-form__input"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="contact-form__input"
            />
            <textarea
              placeholder="Message"
              rows={5}
              className="contact-form__textarea"
            />
            <button type="submit" className="contact-form__btn">
              Send &rarr;
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
