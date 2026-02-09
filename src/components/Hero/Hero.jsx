import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ReactTyped } from "react-typed";
import { FiX, FiDownload } from "react-icons/fi";
import { personalInfo } from "../../data/content";
import "./Hero.css";

export default function Hero() {
  const [showResume, setShowResume] = useState(false);

  return (
    <section className="hero" id="about">
      <div className="container hero__inner">
        <div className="hero__text">
          <motion.p
            className="hero__greeting"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Hi, I am
          </motion.p>

          <motion.h1
            className="hero__name"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.5 }}
          >
            {personalInfo.name}
          </motion.h1>

          <motion.div
            className="hero__role"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <span className="hero__role-prefix">I'm a </span>
            <ReactTyped
              strings={personalInfo.roles}
              typeSpeed={60}
              backSpeed={40}
              loop
              className="hero__typed"
            />
          </motion.div>

          <motion.p
            className="hero__bio"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.5 }}
          >
            {personalInfo.bio}
          </motion.p>

          <motion.div
            className="hero__buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            <button
              className="hero__btn hero__btn--primary"
              onClick={() => setShowResume(true)}
            >
              Check Resume
            </button>
            <a
              href="/resume.pdf"
              download="Mohammed_Faris_Sait_Resume.pdf"
              className="hero__btn hero__btn--secondary"
            >
              Download &darr;
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero__image"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.6, ease: "easeOut" }}
        >
          <div className="hero__photo-ring">
            <img
              src="/photo.jpg"
              alt="Mohammed Faris Sait"
              className="hero__photo"
            />
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {showResume && (
          <motion.div
            className="resume-modal__overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setShowResume(false)}
          >
            <motion.div
              className="resume-modal"
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="resume-modal__actions">
                <a
                  href="/resume.pdf"
                  download="Mohammed_Faris_Sait_Resume.pdf"
                  className="resume-modal__download"
                >
                  <FiDownload /> Download
                </a>
                <button
                  className="resume-modal__close"
                  onClick={() => setShowResume(false)}
                >
                  <FiX />
                </button>
              </div>
              <img
                src="/resume.png"
                alt="Resume - Mohammed Faris Sait"
                className="resume-modal__image"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
