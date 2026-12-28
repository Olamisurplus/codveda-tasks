import { useRef, useState } from "react";

import {
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
} from "../components/Icons.jsx";
import { faqs } from "../data/content.js";
import { usePlatform } from "../context/PlatformContext.jsx";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

const COPY = {
  name: {
    empty: "Please enter your name.",
    short: "Your name needs at least two characters.",
  },
  email: {
    empty: "Please enter your email address.",
    bad: "Enter a valid email address, like you@example.com.",
  },
  message: {
    empty: "Please tell us how we can help.",
    short: "A little more detail helps — ten characters or more.",
  },
};

function validate(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) errors.name = COPY.name.empty;
  else if (name.length < 2) errors.name = COPY.name.short;

  if (!email) errors.email = COPY.email.empty;
  else if (!EMAIL_RE.test(email)) errors.email = COPY.email.bad;

  if (!message) errors.message = COPY.message.empty;
  else if (message.length < 10) errors.message = COPY.message.short;

  return errors;
}

export default function Contact() {
  const { firstName, learner } = usePlatform();
  const refs = { name: useRef(null), email: useRef(null), message: useRef(null) };

  const [values, setValues] = useState({ name: learner || "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = (field) => (event) => {
    const next = { ...values, [field]: event.target.value };
    setValues(next);
    if (touched[field]) {
      const nextErrors = validate(next);
      setErrors((current) => ({ ...current, [field]: nextErrors[field] }));
    }
  };

  const handleBlur = (field) => () => {
    setTouched((current) => ({ ...current, [field]: true }));
    const nextErrors = validate(values);
    setErrors((current) => ({ ...current, [field]: nextErrors[field] }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate(values);

    setErrors(nextErrors);
    setTouched({ name: true, email: true, message: true });

    const invalid = ["name", "email", "message"].find((field) => nextErrors[field]);
    if (invalid) {
      refs[invalid].current?.focus();
      return;
    }

    setSent(true);
  };

  const reset = () => {
    setValues({ name: "", email: "", message: "" });
    setErrors({});
    setTouched({});
    setSent(false);
  };

  return (
    <>
      <section className="page-head">
        <div className="wrap page-head__inner">
          <p className="pill">Contact</p>
          <h1 className="page-head__title">
            Tell us where you want to be <span className="accent">in a year.</span>
          </h1>
          <p className="page-head__text">
            A real advisor reads every message, usually within two working days.
            Ask about the right track, cohort dates, team invoicing — anything.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap contact">
          {/* --------------------------------------------------- form */}
          <div className="panel">
            {sent ? (
              <div className="receipt" role="status">
                <span className="receipt__icon" aria-hidden="true">
                  <CheckIcon size={24} />
                </span>
                <h2 className="receipt__title">Thanks {firstName} — message sent.</h2>
                <p className="receipt__text">
                  Your message is on its way to an advisor. You will hear back
                  within two working days, and your saved courses are still
                  waiting on the home page.
                </p>
                <button type="button" className="button button--outline-dark" onClick={reset}>
                  Send another message
                </button>
              </div>
            ) : (
              <form className="form" onSubmit={handleSubmit} noValidate>
                <h2 className="form__title">Send a message</h2>
                <p className="form__text">
                  All three fields are required. This demo does not send data
                  anywhere — validation happens in the browser.
                </p>

                <div className="field">
                  <label className="field__label" htmlFor="name">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    ref={refs.name}
                    type="text"
                    autoComplete="name"
                    className={`field__control${errors.name ? " field__control--bad" : ""}`}
                    value={values.name}
                    onChange={handleChange("name")}
                    onBlur={handleBlur("name")}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    placeholder="Amara Okonkwo"
                  />
                  {errors.name ? (
                    <p className="field__error" id="name-error">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="email">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    ref={refs.email}
                    type="email"
                    autoComplete="email"
                    className={`field__control${errors.email ? " field__control--bad" : ""}`}
                    value={values.email}
                    onChange={handleChange("email")}
                    onBlur={handleBlur("email")}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    placeholder="you@example.com"
                  />
                  {errors.email ? (
                    <p className="field__error" id="email-error">
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="message">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    ref={refs.message}
                    rows={5}
                    className={`field__control field__control--area${
                      errors.message ? " field__control--bad" : ""
                    }`}
                    value={values.message}
                    onChange={handleChange("message")}
                    onBlur={handleBlur("message")}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    placeholder="I am a project coordinator who wants to move into product design…"
                  />
                  {errors.message ? (
                    <p className="field__error" id="message-error">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <button className="button button--primary button--wide" type="submit">
                  Send message
                  <ArrowRightIcon size={17} />
                </button>
              </form>
            )}
          </div>

          {/* -------------------------------------------------- aside */}
          <aside className="contact__side">
            <section className="contact-card">
              <h2 className="contact-card__title">Talk to us directly</h2>

              <ul className="contact-list">
                <li>
                  <span className="contact-list__icon" aria-hidden="true">
                    <MailIcon size={17} />
                  </span>
                  <span>
                    <span className="contact-list__label">Email</span>
                    <a className="contact-list__value" href="mailto:hello@skillbridge.app">
                      hello@skillbridge.app
                    </a>
                  </span>
                </li>
                <li>
                  <span className="contact-list__icon" aria-hidden="true">
                    <PhoneIcon size={17} />
                  </span>
                  <span>
                    <span className="contact-list__label">Phone</span>
                    <a className="contact-list__value" href="tel:+2348000000000">
                      +234 800 000 0000
                    </a>
                  </span>
                </li>
                <li>
                  <span className="contact-list__icon" aria-hidden="true">
                    <PinIcon size={17} />
                  </span>
                  <span>
                    <span className="contact-list__label">Studio</span>
                    <span className="contact-list__value">
                      14 Adeola Odeku St, Victoria Island, Lagos
                    </span>
                  </span>
                </li>
                <li>
                  <span className="contact-list__icon" aria-hidden="true">
                    <ClockIcon size={17} />
                  </span>
                  <span>
                    <span className="contact-list__label">Hours</span>
                    <span className="contact-list__value">Mon–Fri · 09:00–17:00 WAT</span>
                  </span>
                </li>
              </ul>
            </section>

            <section className="panel panel--flat">
              <h2 className="side-title">Quick answers</h2>
              <dl className="faq">
                {faqs.map((item) => (
                  <div className="faq__item" key={item.q}>
                    <dt className="faq__q">{item.q}</dt>
                    <dd className="faq__a">{item.a}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </aside>
        </div>
      </section>
    </>
  );
}
