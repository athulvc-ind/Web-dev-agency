import { useState } from "react";
import { sendContactMessage } from "../api/contactClient";
import "./ContactPage.css";

function ContactPage() {
  const [notice, setNotice] = useState("");
  const [isSending, setIsSending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setNotice("Sending...");
    setIsSending(true);

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      await sendContactMessage(Object.fromEntries(formData));
      setNotice("Message sent successfully!");
      form.reset();
    } catch (error) {
      setNotice(error.message || "Something went wrong. Please try again.");
    } finally {
      setIsSending(false);
    }
  }

  return (
    <article className="contact-page">
      <section className="contact-page-intro">
        <p className="contact-page-eyebrow">Get in touch</p>
        <h1>Let’s start a conversation.</h1>
        <p>
          Have a project, a question, or an idea you’d like to explore? Tell us
          a little about it.
        </p>
      </section>

      <section className="contact-page-content">
        <div className="contact-page-aside">
          <span className="contact-page-mark" aria-hidden="true">✳</span>
          <h2>Good things begin with a hello.</h2>
          <p>
            Share what you’re working on and what you hope to achieve. We’ll use
            that as a starting point for the conversation.
          </p>
        </div>

        <form className="contact-page-form" onSubmit={handleSubmit}>
          <label htmlFor="contact-name">Your name</label>
          <input
            autoComplete="name"
            id="contact-name"
            name="name"
            placeholder="Name"
            required
          />

          <label htmlFor="contact-email">Email address</label>
          <input
            autoComplete="email"
            id="contact-email"
            name="email"
            placeholder="you@example.com"
            required
            type="email"
          />

          <label htmlFor="contact-message">A little about your project</label>
          <textarea
            id="contact-message"
            name="message"
            placeholder="What would you like to make?"
            required
            rows="5"
          />

          <button disabled={isSending} type="submit">
            {isSending ? "Sending..." : "Send message"} <span aria-hidden="true">→</span>
          </button>
          <p className="contact-page-notice" aria-live="polite">
            {notice}
          </p>
        </form>
      </section>
    </article>
  );
}

export default ContactPage;
