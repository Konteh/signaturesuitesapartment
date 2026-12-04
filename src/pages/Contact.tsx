import { type FormEvent, useState } from "react"
import emailjs from "@emailjs/browser"

import type { Page } from "@/types"
import Button from "@/components/ui/Button"
import Icon from "@/components/ui/Icon"

export default function Contact({ navigate }: { navigate: (p: Page) => void }) {
  const [submissionState, setSubmissionState] =
    useState<"idle" | "sending" | "sent" | "error" | "not-configured">("idle")

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (!serviceId || !templateId || !publicKey) {
      setSubmissionState("not-configured")
      return
    }

    const form = event.currentTarget
    setSubmissionState("sending")

    try {
      await emailjs.sendForm(serviceId, templateId, form, { publicKey })
      form.reset()
      setSubmissionState("sent")
    } catch (error) {
      console.error("EmailJS enquiry submission failed:", error)
      setSubmissionState("error")
    }
  }

  return (
    <main className="contact-page">
      <section className="contact-head section">
        <div>
          <span className="eyebrow">Get in touch</span>
          <h1>
            We’d love to
            <br />
            hear from you.
          </h1>
          <p>
            Planning a stay or simply have a question? Our team is here to help.
          </p>
        </div>
        <div className="contact-details">
          <div>
            <Icon name="phone" />
            <span>
              <small>Call or WhatsApp</small>+220 83 3344167
            </span>
          </div>
          <div>
            <Icon name="mail" />
            <span>
              <small>Email</small>stay@signaturesuites.gm
            </span>
          </div>
          <div>
            <Icon name="pin" />
            <span>
              <small>Visit</small>Bijilo, The Gambia
            </span>
          </div>
          <p className="placeholder-note">
            {/* Phone and email details are placeholders pending client content. */}
          </p>
        </div>
      </section>
      <section className="contact-body">
        <form onSubmit={handleSubmit}>
          <span className="eyebrow">Send an enquiry</span>
          <h2>How can we help?</h2>
          <div className="form-row">
            <label>
              First name
              <input name="first_name" required placeholder="Your first name" />
            </label>
            <label>
              Last name
              <input name="last_name" required placeholder="Your last name" />
            </label>
          </div>
          <label>
            Email address
            <input
              name="reply_to"
              required
              type="email"
              placeholder="you@example.com"
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              required
              rows={5}
              placeholder="Tell us about your stay..."
            />
          </label>
          <Button
            type="submit"
            kind="dark"
            disabled={submissionState === "sending"}
          >
            {submissionState === "sending"
              ? "Sending..."
              : submissionState === "sent"
                ? "Enquiry sent"
                : "Send enquiry"}{" "}
            <Icon
              name={submissionState === "sent" ? "check" : "arrow"}
              size={18}
            />
          </Button>
          {submissionState === "sent" && (
            <p className="success-copy" role="status">
              Thank you. Your enquiry has been sent and our team will be in
              touch.
            </p>
          )}
          {submissionState === "error" && (
            <p className="success-copy error-copy" role="alert">
              We couldn’t send your enquiry. Please try again or email
              stay@signaturesuites.gm directly.
            </p>
          )}
          {submissionState === "not-configured" && (
            <p className="success-copy error-copy" role="alert">
              Email enquiries aren’t configured yet. Please email
              stay@signaturesuites.gm directly.
            </p>
          )}
        </form>
        <div className="contact-map">
          <iframe
            title="Google Maps location for Signature Suites in Bijilo"
            src="https://www.google.com/maps?q=C7C9%2BX6%20Bijilo&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div>
            <strong>Signature Suites</strong>
            <p>C7C9+X6 Bijilo, The Gambia</p>
            <button onClick={() => navigate("booking")}>
              Book your stay <Icon name="arrow" size={16} />
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}
