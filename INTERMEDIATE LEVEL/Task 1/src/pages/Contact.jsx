import { useEffect, useState } from "react";
import { CheckCircle2, Github, Instagram, Linkedin, Mail, MapPin, Twitter } from "lucide-react";

import { useUser } from "../context/UserContext.jsx";

const EMPTY_FORM = { name: "", email: "", message: "" };

const SOCIALS = [
  { label: "TaskFlow on X", href: "https://x.com", Icon: Twitter },
  { label: "TaskFlow on LinkedIn", href: "https://linkedin.com", Icon: Linkedin },
  { label: "TaskFlow on Instagram", href: "https://instagram.com", Icon: Instagram },
  { label: "TaskFlow on GitHub", href: "https://github.com", Icon: Github },
];

/** Pure validation helpers — easy to read and easy to test. */
function validate(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  } else if (values.name.trim().length < 2) {
    errors.name = "Your name must be at least 2 characters.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address, e.g. you@example.com.";
  }

  if (!values.message.trim()) {
    errors.message = "Please write a short message.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Your message must be at least 10 characters.";
  }

  return errors;
}

export default function Contact() {
  const { name } = useUser();

  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  /* Pre-fill the name from the shared Context state (only once) */
  useEffect(() => {
    setValues((current) =>
      current.name ? current : { ...current, name }
    );
  }, [name]);

  function handleChange(event) {
    const { name: field, value } = event.target;

    setValues((current) => ({ ...current, [field]: value }));

    /* Re-validate live, but only after the field has been used */
    if (touched[field]) {
      setErrors(validate({ ...values, [field]: value }));
    }
  }

  function handleBlur(event) {
    const field = event.target.name;
    setTouched((current) => ({ ...current, [field]: true }));
    setErrors(validate(values));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);
    setTouched({ name: true, email: true, message: true });

    if (Object.keys(nextErrors).length > 0) {
      /* Focus the first invalid field for keyboard users */
      const firstField = Object.keys(nextErrors)[0];
      document.getElementById(firstField)?.focus();
      return;
    }

    /* Frontend only: show a confirmation without reloading the page */
    setSubmitted(true);
    setValues({ ...EMPTY_FORM, name });
    setTouched({});
  }

  const fieldError = (field) => (touched[field] ? errors[field] : "");

  return (
    <>
      <section className="section section--top">
        <div className="container about-intro">
          <p className="eyebrow">Contact</p>
          <h1 className="page-title">
            Let's talk about <span className="text-gradient">your workflow</span>
          </h1>
          <p className="page-lede">
            Questions about TaskFlow, feedback on the product or a partnership
            idea? Send a message and we will get back to you within two working
            days.
          </p>
        </div>
      </section>

      <section className="section section--alt section--flush-top">
        <div className="container contact">
          {/* ---------------------------- FORM --------------------------- */}
          <div className="contact__card">
            <h2 className="section__title section__title--left">
              Send us a message
            </h2>
            <p className="body-text body-text--tight">
              Fields marked with * are required.
            </p>

            <form className="form" onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label className="field-label" htmlFor="name">
                  Full name *
                </label>
                <input
                  id="name"
                  name="name"
                  className={`input${fieldError("name") ? " input--invalid" : ""}`}
                  type="text"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Ada Obi"
                  autoComplete="name"
                  aria-invalid={fieldError("name") ? "true" : "false"}
                  aria-describedby="name-error"
                />
                <p className="field-error" id="name-error" role="alert">
                  {fieldError("name")}
                </p>
              </div>

              <div className="field">
                <label className="field-label" htmlFor="email">
                  Email address *
                </label>
                <input
                  id="email"
                  name="email"
                  className={`input${fieldError("email") ? " input--invalid" : ""}`}
                  type="email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="you@example.com"
                  autoComplete="email"
                  aria-invalid={fieldError("email") ? "true" : "false"}
                  aria-describedby="email-error"
                />
                <p className="field-error" id="email-error" role="alert">
                  {fieldError("email")}
                </p>
              </div>

              <div className="field">
                <label className="field-label" htmlFor="message">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  className={`input input--textarea${
                    fieldError("message") ? " input--invalid" : ""
                  }`}
                  rows={5}
                  value={values.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Tell us what you're working on…"
                  aria-invalid={fieldError("message") ? "true" : "false"}
                  aria-describedby="message-error"
                />
                <p className="field-error" id="message-error" role="alert">
                  {fieldError("message")}
                </p>
              </div>

              <button type="submit" className="btn btn--primary btn--block">
                Send message
              </button>

              {/* Success confirmation, announced politely */}
              <p className="form__status" role="status" aria-live="polite">
                {submitted ? (
                  <>
                    <CheckCircle2 size={18} aria-hidden="true" />
                    Thanks {name.split(" ")[0]} — your message has been sent. We
                    will reply within two working days.
                  </>
                ) : (
                  ""
                )}
              </p>
            </form>
          </div>

          {/* ------------------------- CONTACT INFO ---------------------- */}
          <aside className="contact__aside">
            <h2 className="contact__aside-title">Other ways to reach us</h2>

            <ul className="contact__list">
              <li>
                <span className="contact__icon" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <div>
                  <p className="contact__label">Email</p>
                  <a href="mailto:hello@taskflow.app">hello@taskflow.app</a>
                </div>
              </li>
              <li>
                <span className="contact__icon" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <div>
                  <p className="contact__label">Office</p>
                  <p>14 Marina Road, Lagos, Nigeria</p>
                </div>
              </li>
            </ul>

            <div className="contact__socials">
              <p className="contact__label">Follow along</p>
              <ul className="socials">
                {SOCIALS.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      className="social"
                      href={href}
                      aria-label={label}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Icon size={17} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <p className="contact__note">
              Support hours: Monday to Friday, 9am – 5pm (WAT).
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
