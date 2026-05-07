import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import { useMagnetic } from "@/hooks/useMagnetic";

// ─── EmailJS config ────────────────────────────────────────────────────────
// Pulled from VITE_EMAILJS_* env vars (see .env.example). If any is missing,
// the form refuses to send and surfaces a "not configured" notice — better
// than a silent failure for the user.
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const isConfigured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

// ─── Validation ────────────────────────────────────────────────────────────
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function validate({ name, email, subject, message }) {
  const errors = {};
  if (!name.trim()) errors.name = "Required.";
  else if (name.trim().length < 2) errors.name = "Too short.";
  if (!email.trim()) errors.email = "Required.";
  else if (!EMAIL_RE.test(email.trim())) errors.email = "Doesn't look like an email.";
  if (!subject.trim()) errors.subject = "Required.";
  else if (subject.trim().length < 3) errors.subject = "Too short.";
  if (!message.trim()) errors.message = "Required.";
  else if (message.trim().length < 10) errors.message = "At least 10 characters.";
  return errors;
}

const initial = { name: "", email: "", subject: "", message: "" };

export function ContactForm() {
  const formRef = useRef(null);
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  // Honeypot — bots fill this; humans never see it. Submit aborts if non-empty.
  const [hp, setHp] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState("");
  const submitRef = useMagnetic(0.2);

  const onChange = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (touched[k]) {
      setErrors(validate({ ...values, [k]: e.target.value }));
    }
  };
  const onBlur = (k) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validate(values));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (hp.trim() !== "") {
      // Silently swallow — bot. Show success anyway so they don't retry.
      setStatus("success");
      return;
    }
    const errs = validate(values);
    setTouched({ name: true, email: true, subject: true, message: true });
    setErrors(errs);
    if (Object.keys(errs).length) return;

    if (!isConfigured) {
      setStatus("error");
      setErrorMsg(
        "Email is not yet configured. Set VITE_EMAILJS_* in your .env file."
      );
      return;
    }

    setStatus("sending");
    try {
      // EmailJS reads field names directly from the form. Make sure the
      // template variables are: from_name, from_email, subject, message.
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, {
        publicKey: PUBLIC_KEY,
      });
      setStatus("success");
      setValues(initial);
      setTouched({});
      setErrors({});
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err?.text ||
          err?.message ||
          "Could not send. Try email directly: malshanshalinda114@gmail.com"
      );
    }
  };

  // Success view replaces the whole form — feels like the message landed.
  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
        style={{
          padding: "48px 32px",
          border: "1px solid var(--line-2)",
          borderRadius: 4,
          textAlign: "center",
          maxWidth: 560,
        }}
      >
        <div
          className="mono"
          style={{
            fontSize: 11,
            letterSpacing: ".18em",
            textTransform: "uppercase",
            color: "var(--accent)",
            marginBottom: 16,
          }}
        >
          ✓ Message sent
        </div>
        <h3
          style={{
            fontFamily: "var(--serif, Fraunces)",
            fontWeight: 300,
            fontSize: 36,
            lineHeight: 1.1,
            letterSpacing: "-.02em",
            marginBottom: 12,
          }}
        >
          Thanks. <em style={{ color: "var(--accent)" }}>I'll reply soon.</em>
        </h3>
        <p className="body-text" style={{ margin: "0 auto 24px" }}>
          You'll get a response within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mono"
          style={{
            fontSize: 11,
            letterSpacing: ".14em",
            textTransform: "uppercase",
            color: "var(--muted)",
            borderBottom: "1px solid var(--line-2)",
            paddingBottom: 2,
          }}
        >
          Send another →
        </button>
      </motion.div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 24,
        maxWidth: 720,
      }}
      className="contact-form"
    >
      <Field
        label="Name"
        name="from_name"
        value={values.name}
        onChange={onChange("name")}
        onBlur={onBlur("name")}
        error={touched.name && errors.name}
        autoComplete="name"
        required
      />
      <Field
        label="Email"
        name="from_email"
        type="email"
        value={values.email}
        onChange={onChange("email")}
        onBlur={onBlur("email")}
        error={touched.email && errors.email}
        autoComplete="email"
        required
      />
      <Field
        label="Subject"
        name="subject"
        value={values.subject}
        onChange={onChange("subject")}
        onBlur={onBlur("subject")}
        error={touched.subject && errors.subject}
        full
        required
      />
      <Field
        label="Message"
        name="message"
        as="textarea"
        rows={6}
        value={values.message}
        onChange={onChange("message")}
        onBlur={onBlur("message")}
        error={touched.message && errors.message}
        full
        required
      />

      {/* Honeypot — visually hidden, bots fill it, humans never see it. */}
      <label
        aria-hidden="true"
        tabIndex={-1}
        style={{
          position: "absolute",
          left: "-9999px",
          width: 1,
          height: 1,
          overflow: "hidden",
        }}
      >
        Don't fill this field
        <input
          type="text"
          name="company_website"
          value={hp}
          onChange={(e) => setHp(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
      </label>

      <div
        style={{
          gridColumn: "1 / -1",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
          flexWrap: "wrap",
          marginTop: 8,
        }}
      >
        <p
          className="mono"
          style={{
            fontSize: 11,
            letterSpacing: ".06em",
            color: "var(--muted)",
            maxWidth: 380,
            margin: 0,
          }}
        >
          {isConfigured
            ? "// Sent over EmailJS — encrypted in transit. No data stored on this site."
            : "// Form not configured. Drop EmailJS keys in .env to enable."}
        </p>
        <button
          ref={submitRef}
          type="submit"
          disabled={status === "sending"}
          className="btn primary"
          style={{ minWidth: 180 }}
        >
          {status === "sending" ? "Sending…" : "Send message"}
          {status !== "sending" && (
            <span className="arr" aria-hidden="true">↗</span>
          )}
        </button>
      </div>

      <AnimatePresence>
        {status === "error" && errorMsg && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            style={{
              gridColumn: "1 / -1",
              padding: "12px 16px",
              border: "1px solid var(--accent)",
              borderRadius: 4,
              fontSize: 13,
              color: "var(--accent)",
              fontFamily: "var(--mono)",
              letterSpacing: ".04em",
            }}
            role="alert"
          >
            ! {errorMsg}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 720px) {
          .contact-form { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </form>
  );
}

// ─── Editorial form field — animated underline on focus ────────────────────
function Field({
  label,
  name,
  type = "text",
  as = "input",
  rows,
  value,
  onChange,
  onBlur,
  error,
  full = false,
  required = false,
  autoComplete,
}) {
  const [focused, setFocused] = useState(false);
  const Tag = as;
  return (
    <label
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 6,
        gridColumn: full ? "1 / -1" : "auto",
        position: "relative",
      }}
    >
      <span
        className="mono"
        style={{
          fontSize: 11,
          letterSpacing: ".16em",
          textTransform: "uppercase",
          color: error ? "var(--accent)" : "var(--muted)",
        }}
      >
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </span>
      <Tag
        name={name}
        type={as === "input" ? type : undefined}
        rows={rows}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={(e) => {
          setFocused(false);
          onBlur?.(e);
        }}
        autoComplete={autoComplete}
        required={required}
        data-cursor="text"
        style={{
          appearance: "none",
          background: "transparent",
          border: 0,
          borderBottom: `1px solid ${
            error ? "var(--accent)" : "var(--line-2)"
          }`,
          padding: "10px 0",
          fontFamily: "var(--sans, Inter)",
          fontSize: 16,
          color: "var(--ink)",
          outline: "none",
          resize: as === "textarea" ? "vertical" : "none",
          minHeight: as === "textarea" ? 140 : "auto",
          lineHeight: 1.5,
          transition: "border-color .25s ease",
        }}
      />
      {/* Animated focus underline — overlays the static one. */}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: error ? 22 : 0,
          height: 1,
          background: "var(--accent)",
          transformOrigin: "left",
          transform: `scaleX(${focused ? 1 : 0})`,
          transition: "transform .35s cubic-bezier(.2,.8,.2,1)",
          pointerEvents: "none",
        }}
      />
      {error && (
        <span
          className="mono"
          style={{
            fontSize: 10.5,
            letterSpacing: ".08em",
            color: "var(--accent)",
            marginTop: 2,
          }}
          role="alert"
        >
          {error}
        </span>
      )}
    </label>
  );
}
