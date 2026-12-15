import React from "react";
import Title from "../common/Title";
import ContactForm from "./Form";

const Contact = () => {
  return (
    <div className="page" id="contact">
      <Title icon="fas fa-envelope">Contact</Title>
      <p className="contact__direct">
        Write to me here, at <a href="mailto:sebahattinozdmr@gmail.com">sebahattinozdmr@gmail.com</a>, or on{" "}
        <a href="https://www.linkedin.com/in/sebahattinozdemir" target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        .
      </p>
      <ContactForm />
    </div>
  );
};

export default Contact;
