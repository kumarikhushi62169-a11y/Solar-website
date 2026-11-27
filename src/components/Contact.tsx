"use client";

import { useState, type FormEvent } from "react";

export default function Contact() {
  const [status, setStatus] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const submitContactForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const subject = String(form.get("subject") || "").trim();
    const message = String(form.get("message") || "").trim();
    const whatsappMessage = [
      "Hello Piezowabe Energy, I would like to discuss a clean-energy solution.",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || "Not provided"}`,
      `Subject: ${subject}`,
      `Message: ${message}`,
    ].join("\n");
    const whatsappUrl = `https://wa.me/917668144354?text=${encodeURIComponent(whatsappMessage)}`;
    event.currentTarget.reset();
    setWhatsappUrl(whatsappUrl);
    setStatus("Your enquiry is ready. Open WhatsApp below to send it to our team.");
  };

  return (
    <section className="section white" id="contact">
      <div className="wrap contactgrid">
        <div>
          <div className="kicker">Contact us</div>
          <h2>Let&apos;s create something sustainable.</h2>
          <p className="lead">Tell us about your project. Our team will connect with you to discuss the right solution.</p>
          <div className="contactitem">
            <small>Email</small>
            <a href="mailto:jainsaurabh320@gmail.com"><b>jainsaurabh320@gmail.com</b></a>
          </div>
          <div className="contactitem">
            <small>Phone</small>
            <b>
              <a href="tel:+917668144354">+91 76681 44354</a>
              {" · "}
              <a href="tel:+919557872554">+91 95578 72554</a>
            </b>
          </div>
          <div className="contactitem">
            <small>Contact person</small>
            <b>Saurabh Jain · Founder &amp; CEO</b>
          </div>
        </div>
        <form className="form" onSubmit={submitContactForm}>
          <div className="fields">
            <div className="field">
              <label htmlFor="contact-name">Full name</label>
              <input id="contact-name" name="name" required maxLength={80} autoComplete="name" placeholder="Your name" />
            </div>
            <div className="field">
              <label htmlFor="contact-email">Email address</label>
              <input id="contact-email" name="email" required type="email" maxLength={120} autoComplete="email" placeholder="you@example.com" />
            </div>
            <div className="field">
              <label htmlFor="contact-phone">Phone number</label>
              <input id="contact-phone" name="phone" type="tel" inputMode="tel" maxLength={18} autoComplete="tel" placeholder="+91" />
            </div>
            <div className="field">
              <label htmlFor="contact-subject">Subject</label>
              <select id="contact-subject" name="subject" defaultValue="General enquiry">
                <option>General enquiry</option>
                <option>Solar installation</option>
                <option>Piezoelectric flooring</option>
                <option>Partnership</option>
              </select>
            </div>
            <div className="field full">
              <label htmlFor="contact-message">Message</label>
              <textarea id="contact-message" name="message" required maxLength={1000} placeholder="Tell us about your requirements..." />
            </div>
            <div className="field full">
              <button className="btn" type="submit">Send Message ↗</button>
            </div>
          </div>
          {status && (
            <div className="form-status" role="status" aria-live="polite">
              <p>{status}</p>
              <a href={whatsappUrl} target="_blank" rel="noreferrer">Continue to WhatsApp ↗</a>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
