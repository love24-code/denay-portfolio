import { useState, useRef } from "react";

import {
  Mail,
  UserRound,
  Building2,
  MessageSquare,
  Send,
  ShieldCheck,
  CheckCircle,
  AlertCircle,
  LoaderCircle,
  RotateCcw,
  Info,
  BriefcaseBusiness,
} from "lucide-react";

import {
  contactFormConfig,
  inquiryTypes,
  contactProfile,
} from "../data/contact";


// ======================================================
// Form Validation
// ======================================================

function validateContactForm(values) {
  const errors = {};
  const limits = contactFormConfig.limits;

  const name = values.name.trim();
  const email = values.email.trim();
  const organization = values.organization.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


  // Name Validation

  if (!name) {
    errors.name = "Please enter your full name.";
  } else if (name.length > limits.name) {
    errors.name =
      `Name cannot exceed ${limits.name} characters.`;
  }


  // Email Validation

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (email.length > limits.email) {
    errors.email = "Email address is too long.";
  } else if (!emailPattern.test(email)) {
    errors.email = "Please enter a valid email address.";
  }


  // Organization Validation

  if (organization.length > limits.organization) {
    errors.organization =
      `Organization cannot exceed ${limits.organization} characters.`;
  }


  // Inquiry Type Validation

  if (!values.inquiryType) {
    errors.inquiryType =
      "Please select an inquiry type.";
  } else if (
    !inquiryTypes.some(
      (type) => type.value === values.inquiryType
    )
  ) {
    errors.inquiryType =
      "Please select a valid inquiry type.";
  }


  // Subject Validation

  if (!subject) {
    errors.subject = "Please enter a subject.";
  } else if (subject.length > limits.subject) {
    errors.subject =
      `Subject cannot exceed ${limits.subject} characters.`;
  }


  // Message Validation

  if (!message) {
    errors.message = "Please enter your message.";
  } else if (message.length < limits.messageMin) {
    errors.message =
      `Message must contain at least ${limits.messageMin} characters.`;
  } else if (message.length > limits.messageMax) {
    errors.message =
      `Message cannot exceed ${limits.messageMax} characters.`;
  }

  return errors;
}


// ======================================================
// Reusable Field Error
// ======================================================

function FieldError({ name, error }) {
  if (!error) {
    return null;
  }

  return (
    <p
      id={`contact-${name}-error`}
      className="contact-field-error"
    >

      <AlertCircle
        size={15}
        aria-hidden="true"
      />

      {error}

    </p>
  );
}


// ======================================================
// Main Contact Form
// ======================================================

export default function ContactForm() {

  const [values, setValues] = useState({
    ...contactFormConfig.initialValues,
  });

  const [errors, setErrors] = useState({});

  const [touched, setTouched] = useState({});

  const [honeypot, setHoneypot] = useState("");

  const [submissionStatus, setSubmissionStatus] =
    useState("idle");

  const [submissionMessage, setSubmissionMessage] =
    useState("");

  const formRef = useRef(null);

  const submittingRef = useRef(false);

  const limits = contactFormConfig.limits;

  const isConfigured = Boolean(
    contactFormConfig.endpoint.trim()
  );

  const isSubmitting =
    submissionStatus === "submitting";


  // ====================================================
  // Input Change Handler
  // ====================================================

  function handleChange(event) {
    const { name, value } = event.target;

    const updatedValues = {
      ...values,
      [name]: value,
    };

    setValues(updatedValues);

    if (touched[name]) {
      const updatedErrors =
        validateContactForm(updatedValues);

      setErrors((previous) => ({
        ...previous,
        [name]: updatedErrors[name],
      }));
    }

    if (
      submissionStatus === "success" ||
      submissionStatus === "error"
    ) {
      setSubmissionStatus("idle");
      setSubmissionMessage("");
    }
  }


  // ====================================================
  // Input Blur Handler
  // ====================================================

  function handleBlur(event) {
    const { name } = event.target;

    setTouched((previous) => ({
      ...previous,
      [name]: true,
    }));

    const updatedErrors =
      validateContactForm(values);

    setErrors((previous) => ({
      ...previous,
      [name]: updatedErrors[name],
    }));
  }


  // ====================================================
  // Reset Form
  // ====================================================

  function resetForm() {
    if (submittingRef.current) {
      return;
    }

    setValues({
      ...contactFormConfig.initialValues,
    });

    setErrors({});
    setTouched({});
    setHoneypot("");
    setSubmissionStatus("idle");
    setSubmissionMessage("");
  }


  // ====================================================
  // Form Submission
  // ====================================================

  async function handleSubmit(event) {
    event.preventDefault();

    if (submittingRef.current) {
      return;
    }

    setSubmissionMessage("");
    setSubmissionStatus("idle");


    // Validate all fields

    const validationErrors =
      validateContactForm(values);

    setErrors(validationErrors);

    setTouched(
      Object.fromEntries(
        Object.keys(values).map(
          (field) => [field, true]
        )
      )
    );


    // Focus first invalid field

    if (Object.keys(validationErrors).length > 0) {

      setSubmissionStatus("error");

      setSubmissionMessage(
        "Please correct the highlighted fields before continuing."
      );

      const firstInvalidField =
        Object.keys(validationErrors)[0];

      formRef.current
        ?.elements
        ?.namedItem(firstInvalidField)
        ?.focus();

      return;
    }


    // Basic honeypot spam prevention

    if (honeypot.trim()) {

      setSubmissionStatus("error");

      setSubmissionMessage(
        "Your submission could not be processed."
      );

      return;
    }


    // Verify endpoint configuration

    if (!isConfigured) {

      setSubmissionStatus("error");

      setSubmissionMessage(
        "Direct message delivery is not currently configured. Please contact me through LinkedIn."
      );

      return;
    }


    // Prepare submission

    const selectedInquiry = inquiryTypes.find(
      (type) => type.value === values.inquiryType
    );

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      organization: values.organization.trim(),
      inquiryType:
        selectedInquiry?.label || values.inquiryType,
      subject: values.subject.trim(),
      message: values.message.trim(),
      _gotcha: honeypot,
    };


    // Submit to configured form service

    submittingRef.current = true;

    setSubmissionStatus("submitting");

    const controller = new AbortController();

    const timeoutId = setTimeout(
      () => controller.abort(),
      15000
    );

    try {

      const response = await fetch(
        contactFormConfig.endpoint,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },

          body: JSON.stringify(payload),

          signal: controller.signal,
        }
      );

      const result = await response.json();

      if (!response.ok || result.ok === false) {
        throw new Error("Submission failed.");
      }


      // Successful Submission

      setValues({
        ...contactFormConfig.initialValues,
      });

      setErrors({});
      setTouched({});
      setHoneypot("");

      setSubmissionStatus("success");

      setSubmissionMessage(
        "Thank you for reaching out. Your message has been submitted successfully."
      );

    } catch (error) {

      setSubmissionStatus("error");

      setSubmissionMessage(
        error.name === "AbortError"
          ? "The request timed out. Delivery could not be confirmed. Please try again later or contact me through LinkedIn."
          : "Message delivery could not be confirmed. Please try again later or contact me through LinkedIn."
      );

    } finally {

      clearTimeout(timeoutId);

      submittingRef.current = false;

    }
  }


  // ====================================================
  // Contact Form Interface
  // ====================================================

  return (

    <section
      id="contact-form"
      className="contact-form-section section"
    >

      <div className="container">

        <span className="eyebrow">
          Professional Correspondence
        </span>

        <h2 className="section-title">
          Send Me a Message
        </h2>

        <div className="accent-line" />

        <p className="section-description">
          Have a professional opportunity, research
          inquiry, academic partnership, or collaborative
          project in mind? I welcome the opportunity
          to hear from you.
        </p>


        <div className="contact-form-layout">


          {/* ========================================= */}
          {/* Contact Form                              */}
          {/* ========================================= */}

          <div className="card contact-form-card">

            <div className="contact-form-heading">

              <div className="contact-form-heading-icon">

                <Mail
                  size={28}
                  aria-hidden="true"
                />

              </div>

              <div>

                <h3>Professional Inquiry</h3>

                <p>
                  Fields marked with * are required.
                </p>

              </div>

            </div>


            {/* Configuration Notice */}

            {!isConfigured && (

              <div className="contact-form-config-notice">

                <Info
                  size={20}
                  aria-hidden="true"
                />

                <p>
                  Direct message delivery is not currently
                  available. Please use LinkedIn for
                  professional correspondence.
                </p>

              </div>

            )}


            {/* Form */}

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              aria-busy={isSubmitting}
            >

              <fieldset
                className="contact-form-fieldset"
                disabled={isSubmitting}
              >

                <div className="contact-form-grid">


                  {/* Full Name */}

                  <div className="contact-form-group">

                    <label htmlFor="contact-name">

                      <UserRound
                        size={17}
                        aria-hidden="true"
                      />

                      Full Name *

                    </label>

                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Your full name"
                      autoComplete="name"
                      value={values.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      maxLength={limits.name}
                      required
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name
                          ? "contact-name-error"
                          : undefined
                      }
                    />

                    <FieldError
                      name="name"
                      error={errors.name}
                    />

                  </div>


                  {/* Email Address */}

                  <div className="contact-form-group">

                    <label htmlFor="contact-email">

                      <Mail
                        size={17}
                        aria-hidden="true"
                      />

                      Email Address *

                    </label>

                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      maxLength={limits.email}
                      required
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email
                          ? "contact-email-error"
                          : undefined
                      }
                    />

                    <FieldError
                      name="email"
                      error={errors.email}
                    />

                  </div>


                  {/* Organization */}

                  <div className="contact-form-group">

                    <label htmlFor="contact-organization">

                      <Building2
                        size={17}
                        aria-hidden="true"
                      />

                      Organization

                    </label>

                    <input
                      id="contact-organization"
                      name="organization"
                      type="text"
                      placeholder="Company or university"
                      autoComplete="organization"
                      value={values.organization}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      maxLength={limits.organization}
                      aria-invalid={
                        Boolean(errors.organization)
                      }
                      aria-describedby={
                        errors.organization
                          ? "contact-organization-error"
                          : undefined
                      }
                    />

                    <FieldError
                      name="organization"
                      error={errors.organization}
                    />

                  </div>


                  {/* Inquiry Type */}

                  <div className="contact-form-group">

                    <label htmlFor="contact-inquiryType">

                      <BriefcaseBusiness
                        size={17}
                        aria-hidden="true"
                      />

                      Inquiry Type *

                    </label>

                    <select
                      id="contact-inquiryType"
                      name="inquiryType"
                      value={values.inquiryType}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                      aria-invalid={
                        Boolean(errors.inquiryType)
                      }
                      aria-describedby={
                        errors.inquiryType
                          ? "contact-inquiryType-error"
                          : undefined
                      }
                    >

                      <option value="">
                        Select inquiry type
                      </option>

                      {inquiryTypes.map((type) => (

                        <option
                          key={type.value}
                          value={type.value}
                        >
                          {type.label}
                        </option>

                      ))}

                    </select>

                    <FieldError
                      name="inquiryType"
                      error={errors.inquiryType}
                    />

                  </div>


                  {/* Subject */}

                  <div className="contact-form-group contact-form-full-width">

                    <label htmlFor="contact-subject">

                      <MessageSquare
                        size={17}
                        aria-hidden="true"
                      />

                      Subject *

                    </label>

                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      placeholder="What would you like to discuss?"
                      value={values.subject}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      maxLength={limits.subject}
                      required
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={
                        errors.subject
                          ? "contact-subject-error"
                          : undefined
                      }
                    />

                    <FieldError
                      name="subject"
                      error={errors.subject}
                    />

                  </div>


                  {/* Message */}

                  <div className="contact-form-group contact-form-full-width">

                    <label htmlFor="contact-message">

                      <MessageSquare
                        size={17}
                        aria-hidden="true"
                      />

                      Message *

                    </label>

                    <textarea
                      id="contact-message"
                      name="message"
                      rows={8}
                      placeholder="Tell me more about your opportunity, inquiry, or collaboration..."
                      value={values.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      minLength={limits.messageMin}
                      maxLength={limits.messageMax}
                      required
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message
                          ? "contact-message-counter contact-message-error"
                          : "contact-message-counter"
                      }
                    />

                    <div
                      id="contact-message-counter"
                      className="contact-message-counter"
                    >

                      <span>
                        Minimum {limits.messageMin} characters
                      </span>

                      <span>
                        {values.message.length}
                        {" / "}
                        {limits.messageMax}
                      </span>

                    </div>

                    <FieldError
                      name="message"
                      error={errors.message}
                    />

                  </div>

                </div>


                {/* Honeypot Spam Prevention */}

                <div
                  className="contact-honeypot"
                  hidden
                  aria-hidden="true"
                >

                  <label htmlFor="contact-website">
                    Leave this field empty
                  </label>

                  <input
                    id="contact-website"
                    name="_gotcha"
                    type="text"
                    value={honeypot}
                    onChange={(event) =>
                      setHoneypot(event.target.value)
                    }
                    tabIndex={-1}
                    autoComplete="off"
                  />

                </div>


                {/* Privacy Notice */}

                <div className="contact-privacy-notice">

                  <ShieldCheck
                    size={23}
                    aria-hidden="true"
                  />

                  <div>

                    <h4>Privacy & Confidentiality</h4>

                    <p>
                      Information submitted through this
                      form is intended for professional
                      correspondence and may be processed
                      by a third-party form delivery service.
                      Please do not include passwords,
                      sensitive personal information,
                      or confidential organizational data.
                    </p>

                  </div>

                </div>


                {/* Submission Actions */}

                <div className="contact-form-actions">

                  <button
                    type="submit"
                    className="btn btn-primary contact-submit-button"
                    disabled={isSubmitting || !isConfigured}
                  >

                    {isSubmitting ? (

                      <>

                        <LoaderCircle
                          size={19}
                          className="contact-loading-icon"
                          aria-hidden="true"
                        />

                        Sending Message...

                      </>

                    ) : (

                      <>

                        <Send
                          size={19}
                          aria-hidden="true"
                        />

                        Send Message

                      </>

                    )}

                  </button>


                  <button
                    type="button"
                    className="btn btn-secondary contact-reset-button"
                    onClick={resetForm}
                    disabled={isSubmitting}
                  >

                    <RotateCcw
                      size={17}
                      aria-hidden="true"
                    />

                    Clear Form

                  </button>

                </div>

              </fieldset>


              {/* Submission Feedback */}

              {submissionMessage && (

                <div
                  className={[
                    "contact-form-feedback",
                    submissionStatus === "success"
                      ? "contact-feedback-success"
                      : "contact-feedback-error",
                  ].join(" ")}
                  role={
                    submissionStatus === "success"
                      ? "status"
                      : "alert"
                  }
                >

                  {submissionStatus === "success" ? (

                    <CheckCircle
                      size={23}
                      aria-hidden="true"
                    />

                  ) : (

                    <AlertCircle
                      size={23}
                      aria-hidden="true"
                    />

                  )}

                  <p>{submissionMessage}</p>

                </div>

              )}

            </form>

          </div>


          {/* ========================================= */}
          {/* Contact Form Sidebar                      */}
          {/* ========================================= */}

          <aside className="contact-form-sidebar">


            {/* Inquiry Guidance */}

            <div className="card contact-guidance-card">

              <MessageSquare
                size={30}
                aria-hidden="true"
              />

              <h3>What to Include</h3>

              <p>
                To help me better understand your inquiry,
                consider including the following information.
              </p>

              <ul className="contact-guidance-list">

                {[
                  "Your name and professional affiliation.",
                  "The purpose of your inquiry.",
                  "Relevant opportunity or project details.",
                  "Potential timelines or expectations.",
                  "Any relevant non-confidential information.",
                ].map((item) => (

                  <li key={item}>

                    <CheckCircle
                      size={17}
                      aria-hidden="true"
                    />

                    <span>{item}</span>

                  </li>

                ))}

              </ul>

            </div>


            {/* Professional Networking */}

            <div className="card contact-alternative-card">

              <BriefcaseBusiness
                size={30}
                aria-hidden="true"
              />

              <h3>Prefer Professional Networking?</h3>

              <p>
                You can also connect with me directly
                through LinkedIn to discuss professional
                opportunities, research interests, and
                potential collaborations.
              </p>

              <a
                href={contactProfile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >

                <BriefcaseBusiness
                  size={18}
                  aria-hidden="true"
                />

                Connect on LinkedIn

              </a>

            </div>


            {/* Professional Communication */}

            <div className="contact-communication-note">

              <ShieldCheck
                size={25}
                aria-hidden="true"
              />

              <div>

                <h4>Professional Communication</h4>

                <p>
                  I value respectful, constructive,
                  and meaningful professional
                  correspondence.
                </p>

              </div>

            </div>

          </aside>

        </div>

      </div>

    </section>
  );
}