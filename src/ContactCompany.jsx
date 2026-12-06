import React from "react";
import "./ContactCompany.css";
import {ChevronLeft} from "lucide-react";
import { useNavigate } from 'react-router-dom';

function ContactCompany({ onFourthNotification }) {
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Contact Us form submitted!");

    if (onFourthNotification) {
        onFourthNotification();
    }
};
  return (
    <div className="company-main">
    <a href="./Investments"><ChevronLeft className="backButton2"  size={24}/></a>

      <h1>Contact Company</h1>

      <p className="company-description">
        Contact the company you want to invest in with any
        specific questions about the business, its goals,
        and information that has not been provided that is
        important to you.
      </p>

      {/* CONTACT FORM */}

      <form className="company-form" onSubmit={handleSubmit}>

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

    </div>
  );
}

export default ContactCompany;
