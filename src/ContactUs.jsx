
import React from "react";
import "./ContactUs.css";

function ContactUs() {
  return (
    <main className="contact-main">

      <h1>Contact Us</h1>

      <p className="contact-description">
        This is to contact the administration of Business Hub.
        You will receive an answer or reply from administration
        after maximum 3 days.
      </p>

      <form className="contact-form">

        <input
          type="text"
          placeholder="Subject:"
          className="subject-input"
          required
        />

        <div className="message-container">
          <label htmlFor="message">
            Message/Feedback/Question:
          </label>

          <textarea
            id="message"
            required
          />
        </div>

        <button type="submit" className="submit-button" >
          Submit <span>▷</span>
        </button>

      </form>

    </main>
  );
}

export default ContactUs;
