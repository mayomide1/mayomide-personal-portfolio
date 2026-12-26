import React from "react";
import Socials from "./Socials";
import "../css/Contact.css";

import { IoIosMail } from "react-icons/io";
import { FaLocationDot } from "react-icons/fa6";
import { FaWhatsapp } from "react-icons/fa";

const EMAIL = "ayomidemamukuyomi5@gmail.com";

const Contact = () => {
  return (
    <>
      <h2 className="about-text">
        <div className="dot"></div>GET IN TOUCH
      </h2>
      <p className="head-text">I'm open to new opportunities</p>

      <div className="contactcard">
        <div className="left">
          <h2 className="about-text">Have a specific project in mind?</h2>
          <p className="connect-text">Let's connect</p>

          <div className="contact-cards">
            <a className="contact-card" href={`mailto:${EMAIL}`}>
              <IoIosMail className="contact-icon" />
              <div className="card-detail">
                <span>Email</span>
                <strong>{EMAIL}</strong>
              </div>
            </a>

            <a
              className="contact-card"
              href="https://wa.me/2347016197076"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp className="contact-icon" />
              <div className="card-detail">
                <span>WhatsApp</span>
                <strong>0701 619 7076</strong>
              </div>
            </a>

            <div className="contact-card is-static">
              <FaLocationDot className="contact-icon" />
              <div className="card-detail">
                <span>Location</span>
                <strong>Lagos, Nigeria</strong>
              </div>
            </div>

            <Socials />
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;