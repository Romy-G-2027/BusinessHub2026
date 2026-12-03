
import React from "react";
import "./ContactCompany.css";

function ContactCompany() {
  return (
    <main className="company-main">

      {/* BACK AND CLOSE BUTTONS */}

      <div className="company-controls">
        <button
          type="button"
          onClick={() => window.history.back()}
        >
          ‹
        </button>

        <button
          type="button"
          onClick={() => window.history.back()}
        >
          ×
        </button>
      </div>

      <h1>Contact Company</h1>

      <p className="company-description">
        Contact the company you want to invest in with any
        specific questions about the business, its goals,
        and information that has not been provided that is
        important to you.
      </p>

      {/* CONTACT FORM */}

      <form className="company-form">

        <input
          type="text"
          placeholder="To (Company Name/Business Owner):"
          required
        />

        <input
          type="text"
          placeholder="From (Investor Name):"
          required
        />

        {/* MESSAGE BOX */}

        <div className="company-message">

          <label htmlFor="investment-message">
            Investment Message/ Questions:
          </label>

          <textarea
            id="investment-message"
            required
          />

        </div>

        {/* SUBMIT BUTTON */}

        <button
          type="submit"
          className="submit-button"
        >
          Submit <span>▷</span>
        </button>

      </form>

    </main>
  );
}

export default ContactCompany;
