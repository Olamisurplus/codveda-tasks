import { useRef, useState } from "react";

import {
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
} from "../components/Icons.jsx";
import { faqs } from "../data/catalog.js";
import { useLearner } from "../context/LearnerContext.jsx";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

const MESSAGES = {
  name: {
    required: "Enter your name so we know who we are replying to.",
    short: "That looks too short — use at least two characters.",
  },
  email: {
    required: "Enter your email address so we can reply.",
    invalid: "That email does not look right. Try name@domain.com.",
  },
  message: {
    required: "Tell us what you need a hand with.",
    short: "A little more detail helps — at least ten characters.",
  },
};

function validate(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) errors.name = MESSAGES.name.required;
  else if (name.length < 2) errors.name = MESSAGES.name.short;

  if (!email) errors.email = MESSAGES.email.required;
  else if (!EMAIL_PATTERN.test(email)) errors.email = MESSAGES.email.invalid;

  if (!message) errors.message = MESSAGES.message.required;
  else if (message.length < 10) errors.message = MESSAGES.message.short;

  return errors;
}

export default function Contact() {
  const { firstName, name } = useLearner();
  const fieldRefs = { name: useRef(null), email: useRef(null), message: useRef(null) };

  const [values, setValues] = useState({
    name: name || "",
    email: "",
    message: "",
  });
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

    const firstInvalid = ["name", "email", "message"].find((field) => nextErrors[field]);
    if (firstInvalid) {
      fieldRefs[firstInvalid].current?.focus();
      return;
    }

    setSent(true);
  };

  const startAgain = () => {
    setValues({ name: "", email: "", message: "" });
    setErrors({});
    setTouched({});
    setSent(false);
  };

  return (
    <>
      <section className="pagehead">
        <div className="shell pagehead__inner">
          <p className="eyebrow">
            <span className="eyebrow__rule" aria-hidden="true" />
            Contact
          </p>
          <h1 className="pagehead__title">
            Tell us where you want to be{" "}
            <em className="pagehead__title-em">in a year.</em>
          </h1>
          <p className="pagehead__lede">
            A real advisor reads every message — usually within two working days.
            Ask about the right track, cohort dates, employer invoicing or
            anything else on your mind.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="shell contact">
          {/* ------------------------------------------------------- form */}
          <div className="card">
            {sent ? (
              <div className="sent" role="status">
                <span className="sent__tick" aria-hidden="true">
                  <CheckIcon size={22} />
                </span>
                <h2 className="sent__title">Thanks {firstName} — message received.</h2>
                <p className="sent__text">
                  An advisor will reply within two working days. In the meantime,
                  the catalogue is open and your saved courses are waiting.
                </p>
                <button type="button" className="btn btn--ghost" onClick={startAgain}>
                  Send another message
                </button>
              </div>
            ) : (
              <form className="form" onSubmit={handleSubmit} noValidate>
                <h2 className="form__title">Send us a message</h2>
                <p className="form__hint">
                  Fields marked with an asterisk are required. Nothing here is
                  stored or sent anywhere — this is a front-end demonstration.
                </p>

                <div className="field">
                  <label className="field__label" htmlFor="name">
                    Full name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    ref={fieldRefs.name}
                    className={`field__input${errors.name ? " field__input--error" : ""}`}
                    type="text"
                    autoComplete="name"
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
                    Email address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    ref={fieldRefs.email}
                    className={`field__input${errors.email ? " field__input--error" : ""}`}
                    type="email"
                    autoComplete="email"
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
                    Your message <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    ref={fieldRefs.message}
                    className={`field__input field__input--area${
                      errors.message ? " field__input--error" : ""
                    }`}
                    rows={5}
                    value={values.message}
                    onChange={handleChange("message")}
                    onBlur={handleBlur("message")}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    placeholder="I work in operations and want to move into product design…"
                  />
                  {errors.message ? (
                    <p className="field__error" id="message-error">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <button className="btn btn--primary btn--block" type="submit">
                  Send message
                  <ArrowRightIcon size={17} />
                </button>
              </form>
            )}
          </div>

          {/* ------------------------------------------------------ aside */}
          <aside className="contact__aside">
            <section className="card card--plain">
              <h2 className="aside__title">Reach us directly</h2>
              <ul className="details">
                <li className="details__row">
                  <span className="details__icon" aria-hidden="true">
                    <MailIcon size={17} />
                  </span>
                  <span>
                    <span className="details__label">Email</span>
                    <a className="details__value" href="mailto:hello@skillbridge.app">
                      hello@skillbridge.app
                    </a>
                  </span>
                </li>
                <li className="details__row">
                  <span className="details__icon" aria-hidden="true">
                    <PhoneIcon size={17} />
                  </span>
                  <span>
                    <span className="details__label">Phone</span>
                    <a className="details__value" href="tel:+2348000000000">
                      +234 800 000 0000
                    </a>
                  </span>
                </li>
                <li className="details__row">
                  <span className="details__icon" aria-hidden="true">
                    <PinIcon size={17} />
                  </span>
                  <span>
                    <span className="details__label">Studio</span>
                    <span className="details__value">
                      14 Adeola Odeku St, Victoria Island, Lagos
                    </span>
                  </span>
                </li>
                <li className="details__row">
                  <span className="details__icon" aria-hidden="true">
                    <ClockIcon size={17} />
                  </span>
                  <span>
                    <span className="details__label">Hours</span>
                    <span className="details__value">Mon–Fri, 09:00–17:00 WAT</span>
                  </span>
                </li>
              </ul>
            </section>

            <section className="card card--plain">
              <h2 className="aside__title">Quick answers</h2>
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
