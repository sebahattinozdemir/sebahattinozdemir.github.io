import React, { useState } from "react";
import { useFormik } from "formik";
import emailjs from "emailjs-com";
import "./index.scss";

const PUBLIC_KEY = "ximLsYJUi8rJDYv7g";

const REQUIRED = {
  name: "Enter your name",
  email: "Enter your email address",
  subject: "Enter a subject",
  message: "Write a message",
};

const validate = (values) => {
  const errors = {};
  Object.keys(REQUIRED).forEach((field) => {
    if (!values[field].trim()) {
      errors[field] = REQUIRED[field];
    }
  });
  if (!errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = "Check the address, like name@company.com";
  }
  return errors;
};

const Field = ({ form, name, label, as: Input = "input", wide, ...inputProps }) => {
  const error = form.touched[name] && form.errors[name];
  return (
    <div className={`contact-form__control ${wide ? "contact-form__control--wide" : ""}`}>
      <label htmlFor={name}>{label}</label>
      <Input
        id={name}
        {...form.getFieldProps(name)}
        {...inputProps}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
      />
      <p className="contact-form__err" id={`${name}-error`}>
        {error}
      </p>
    </div>
  );
};

const ContactForm = () => {
  const [result, setResult] = useState(null);

  const form = useFormik({
    initialValues: { name: "", email: "", subject: "", message: "" },
    validate,
    async onSubmit(values, { resetForm }) {
      setResult(null);
      try {
        await emailjs.send(
          "service_s053o9z",
          "template_8vjqala",
          {
            from_name: values.name,
            from_email: values.email.trim(),
            subject: values.subject,
            message: values.message,
            to_name: "Sebahattin Ozdemir",
          },
          PUBLIC_KEY
        );
        resetForm();
        setResult("sent");
      } catch (e) {
        console.error("Email error:", e);
        setResult("failed");
      }
    },
  });

  return (
    <form className="contact-form" onSubmit={form.handleSubmit} noValidate>
      <Field form={form} name="name" label="Full name" autoComplete="name" />
      <Field form={form} name="email" label="Email address" type="email" autoComplete="email" />
      <Field form={form} name="subject" label="Subject" wide />
      <Field form={form} name="message" label="Message" as="textarea" rows="5" wide />
      <div className="contact-form__control--wide">
        <button className="button button--primary" type="submit" disabled={form.isSubmitting}>
          {form.isSubmitting ? "Sending…" : "Send message"}
        </button>
        <p className="contact-form__result" role="status">
          {result === "sent" && "Message sent. Thank you."}
          {result === "failed" &&
            "The message did not go through. Please email sebahattinozdmr@gmail.com instead."}
        </p>
      </div>
    </form>
  );
};

export default ContactForm;
