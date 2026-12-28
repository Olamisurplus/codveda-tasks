import { useRef, useState } from "react";

import { Arrow, Clock, Mail, Phone, Pin, Tick } from "../components/Icons.jsx";
import { questions } from "../data/catalog.js";
import { useSession } from "../context/SessionContext.jsx";

const EMAIL = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

const ERROR = {
  nameEmpty: "Please enter your name.",
  nameShort: "Your name must be at least 2 characters.",
  emailEmpty: "Please enter your email address.",
  emailBad: "Enter a valid email address, like you@example.com.",
  messageEmpty: "Please tell us how we can help.",
  messageShort: "Your message must be at least 10 characters.",
};

function check(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) errors.name = ERROR.nameEmpty;
  else if (name.length < 2) errors.name = ERROR.nameShort;

  if (!email) errors.email = ERROR.emailEmpty;
  else if (!EMAIL.test(email)) errors.email = ERROR.emailBad;

  if (!message) errors.message = ERROR.messageEmpty;
  else if (message.length < 10) errors.message = ERROR.messageShort;

  return errors;
}

export default function Contact() {
  const { firstName, learner } = useSession();
  const field = { name: useRef(null), email: useRef(null), message: useRef(null) };

  const [values, setValues] = useState({ name: learner || "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [done, setDone] = useState(false);

  const change = (key) => (event) => {
    const next = { ...values, [key]: event.target.value };
    setValues(next);
    if (touched[key]) {
      const nextErrors = check(next);
      setErrors((current) => ({ ...current, [key]: nextErrors[key] }));
    }
  };

  const blur = (key) => () => {
    setTouched((current) => ({ ...current, [key]: true }));
    const nextErrors = check(values);
    setErrors((current) => ({ ...current, [key]: nextErrors[key] }));
  };

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = check(values);
    setErrors(nextErrors);
    setTouched({ name: true, email: true, message: true });

    const first = ["name", "email", "message"].find((key) => nextErrors[key]);
    if (first) {
      field[first].current?.focus();
      return;
    }

    setDone(true);
  };

  const restart = () => {
    setValues({ name: "", email: "", message: "" });
    setErrors({});
    setTouched({});
    setDone(false);
  };

  return (
    <>
      <section className="pageIntro">
        <div className="shell pageIntro__inner">
          <p className="tag">Contact</p>
          <h1 className="pageIntro__title">
            Tell us where you want to be{" "}
            <span className="pageIntro__accent">in a year.</span>
          </h1>
          <p className="pageIntro__text">
            An advisor reads every message — usually within two working days. Ask
            about the right track, cohort dates, employer invoicing, anything.
          </p>
        </div>
      </section>

      <section className="band">
        <div className="shell contact">
          {/* ---------------------------------------------------- form */}
          <div className="formCard">
            {done ? (
              <div className="success" role="status">
                <span className="success__icon" aria-hidden="true">
                  <Tick size={24} />
                </span>
                <h2 className="success__title">Thanks {firstName} — your message is in.</h2>
                <p className="success__text">
                  We will reply within two working days. Your saved courses are
                  still on the home page whenever you want to pick one up.
                </p>
                <button type="button" className="btn btn--outline" onClick={restart}>
                  Send another message
                </button>
              </div>
            ) : (
              <form className="form" onSubmit={submit} noValidate>
                <h2 className="form__title">Send us a message</h2>
                <p className="form__note">
                  All fields required. This is a front-end demo — nothing is sent
                  or stored anywhere.
                </p>

                <div className="group">
                  <label className="group__label" htmlFor="name">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    ref={field.name}
                    type="text"
                    autoComplete="name"
                    className={`group__input${errors.name ? " group__input--bad" : ""}`}
                    value={values.name}
                    onChange={change("name")}
                    onBlur={blur("name")}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    placeholder="Amara Okonkwo"
                  />
                  {errors.name ? (
                    <p className="group__error" id="name-error">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div className="group">
                  <label className="group__label" htmlFor="email">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    ref={field.email}
                    type="email"
                    autoComplete="email"
                    className={`group__input${errors.email ? " group__input--bad" : ""}`}
                    value={values.email}
                    onChange={change("email")}
                    onBlur={blur("email")}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    placeholder="you@example.com"
                  />
                  {errors.email ? (
                    <p className="group__error" id="email-error">
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div className="group">
                  <label className="group__label" htmlFor="message">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    ref={field.message}
                    rows={5}
                    className={`group__input group__input--area${
                      errors.message ? " group__input--bad" : ""
                    }`}
                    value={values.message}
                    onChange={change("message")}
                    onBlur={blur("message")}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    placeholder="I am a project coordinator who wants to move into product design…"
                  />
                  {errors.message ? (
                    <p className="group__error" id="message-error">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <button className="btn btn--primary btn--block" type="submit">
                  Send message
                  <Arrow size={17} />
                </button>
              </form>
            )}
          </div>

          {/* --------------------------------------------------- aside */}
          <aside className="contact__aside">
            <div className="info">
              <h2 className="info__title">Reach us directly</h2>
              <ul className="info__list">
                <li>
                  <span className="info__icon" aria-hidden="true">
                    <Mail size={17} />
                  </span>
                  <span>
                    <span className="info__label">Email</span>
                    <a className="info__value" href="mailto:hello@skillbridge.app">
                      hello@skillbridge.app
                    </a>
                  </span>
                </li>
                <li>
                  <span className="info__icon" aria-hidden="true">
                    <Phone size={17} />
                  </span>
                  <span>
                    <span className="info__label">Phone</span>
                    <a className="info__value" href="tel:+2348000000000">
                      +234 800 000 0000
                    </a>
                  </span>
                </li>
                <li>
                  <span className="info__icon" aria-hidden="true">
                    <Pin size={17} />
                  </span>
                  <span>
                    <span className="info__label">Studio</span>
                    <span className="info__value">
                      14 Adeola Odeku St, Victoria Island, Lagos
                    </span>
                  </span>
                </li>
                <li>
                  <span className="info__icon" aria-hidden="true">
                    <Clock size={17} />
                  </span>
                  <span>
                    <span className="info__label">Hours</span>
                    <span className="info__value">Mon–Fri · 09:00–17:00 WAT</span>
                  </span>
                </li>
              </ul>
            </div>

            <div className="faqCard">
              <h2 className="faqCard__title">Quick answers</h2>
              <dl className="qa">
                {questions.map((item) => (
                  <div className="qa__item" key={item.q}>
                    <dt className="qa__q">{item.q}</dt>
                    <dd className="qa__a">{item.a}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
