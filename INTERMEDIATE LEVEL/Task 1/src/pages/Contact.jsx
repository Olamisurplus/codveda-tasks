import { useEffect, useState } from "react";
import {
  CheckIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "../components/Icons.jsx";
import { useUser } from "../context/UserContext.jsx";

const EMPTY = { name: "", email: "", message: "" };

const DETAILS = [
  {
    Icon: MailIcon,
    label: "Email",
    value: "hello@skillbridge.app",
    href: "mailto:hello@skillbridge.app",
  },
  {
    Icon: PhoneIcon,
    label: "Phone",
    value: "+234 801 234 5678",
    href: "tel:+2348012345678",
  },
  {
    Icon: MapPinIcon,
    label: "Office",
    value: "12 Adeola Odeku Street, Victoria Island, Lagos",
  },
];

/** Pure validation so the rules are easy to read and reuse. */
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
    errors.message = "Please tell us how we can help.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Your message must be at least 10 characters.";
  }

  return errors;
}

export default function Contact() {
  const { name } = useUser();

  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  /* Pre-fill the name from shared state (once) */
  useEffect(() => {
    setValues((current) => (current.name ? current : { ...current, name }));
  }, [name]);

  function handleChange(event) {
    const { name: field, value } = event.target;
    setValues((current) => ({ ...current, [field]: value }));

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
      document.getElementById(Object.keys(nextErrors)[0])?.focus();
      return;
    }

    /* Frontend only: confirm without reloading the page */
    setSubmitted(true);
    setValues({ ...EMPTY, name });
    setTouched({});
  }

  const errorFor = (field) => (touched[field] ? errors[field] : "");

  return (
    <>
      <section className="page-head">
        <div className="container">
          <p className="eyebrow">Contact</p>
          <h1 className="page-title">
            Talk to a real human at <span className="hero__title-accent">SkillBridge</span>
          </h1>
          <p className="page-lede">
            Questions about a course, a learning path or a team plan? Send us a
            message and we will reply within two working days.
          </p>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container contact">
          {/* ------------------------------ FORM ----------------------------- */}
          <div className="contact__card">
            <h2 className="contact__card-title">Send us a message</h2>
            <p className="contact__card-text">
              Signed in as <strong>{name}</strong> — the name field is pre-filled
              from shared state.
            </p>

            <form className="form" onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label className="field__label" htmlFor="name">
                  Your name *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className={`input${errorFor("name") ? " input--invalid" : ""}`}
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Amara Okoye"
                  autoComplete="name"
                  aria-invalid={errorFor("name") ? "true" : "false"}
                  aria-describedby="name-error"
                />
                <p className="field__error" id="name-error" role="alert">
                  {errorFor("name")}
                </p>
              </div>

              <div className="field">
                <label className="field__label" htmlFor="email">
                  Email address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={`input${errorFor("email") ? " input--invalid" : ""}`}
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="you@example.com"
                  autoComplete="email"
                  aria-invalid={errorFor("email") ? "true" : "false"}
                  aria-describedby="email-error"
                />
                <p className="field__error" id="email-error" role="alert">
                  {errorFor("email")}
                </p>
              </div>

              <div className="field">
                <label className="field__label" htmlFor="message">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  className={`input input--textarea${
                    errorFor("message") ? " input--invalid" : ""
                  }`}
                  value={values.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Tell us what you'd like to learn…"
                  aria-invalid={errorFor("message") ? "true" : "false"}
                  aria-describedby="message-error"
                />
                <p className="field__error" id="message-error" role="alert">
                  {errorFor("message")}
                </p>
              </div>

              <button type="submit" className="btn btn--primary btn--block">
                Send message
              </button>

              <p className="form__status" role="status" aria-live="polite">
                {submitted ? (
                  <>
                    <span className="form__status-icon" aria-hidden="true">
                      <CheckIcon size={14} />
                    </span>
                    Thanks {name.split(" ")[0]} — your message is on its way. We
                    will reply within two working days.
                  </>
                ) : (
                  ""
                )}
              </p>
            </form>
          </div>

          {/* --------------------------- DETAILS ---------------------------- */}
          <aside className="contact__aside">
            <h2 className="contact__card-title">Contact details</h2>
            <p className="contact__card-text">
              Support hours are Monday to Friday, 9am – 5pm (WAT).
            </p>

            <ul className="contact__list">
              {DETAILS.map(({ Icon, label, value, href }) => (
                <li key={label}>
                  <span className="contact__icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <div>
                    <p className="contact__label">{label}</p>
                    {href ? <a href={href}>{value}</a> : <p>{value}</p>}
                  </div>
                </li>
              ))}
            </ul>

            <div className="contact__faq">
              <p className="contact__label">Common questions</p>
              <ul>
                <li>Can I preview a course before paying?</li>
                <li>Do you offer team or student discounts?</li>
                <li>How long do I keep access?</li>
              </ul>
              <p className="contact__hint">
                Ask any of these in the form and we will answer directly.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
