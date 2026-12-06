/*import './InvestNow.css';
import { ChevronLeft, X, SendHorizontal } from 'lucide-react';

function InvestNow({closePopup}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Your investment request has been submitted!');
  };

  return (
    <div className="popup-overlay">
      <div className="popup-box">
        <button onClick={closePopup} className="invest-close">
          <X />
        </button>
    <main className="invest-request-page">

      <div className="invest-request-top">
        <button className="invest-back">
          <ChevronLeft />
        </button>
      </div> 

      <div className="invest-request-heading">
        <h1>Invest In This Company!</h1>

        <p>
          To send an investment request to the company fill out
          the information below. The company will contact you
          in 1-3 days.
        </p>
      </div>

      <div className="invest-company-name">
        <h2>
          Invest Now in: <span>TerraYield</span>
        </h2>
      </div>

      <form className="invest-request-form" onSubmit={handleSubmit}>

        <section className="invest-contact-section">
          <h3>Preferred Contact Information</h3>

          <p>
            (Where the owner of the business can contact you if needed)
          </p>

          <div className="invest-contact-row">

            <div className="invest-input-group">
              <label>Phone Number</label>
              <input type="tel" placeholder="| TYPE HERE" required />
            </div>

            <div className="invest-input-group">
              <label>Email</label>
              <input type="email" placeholder="| TYPE HERE" required />
            </div>

          </div>
        </section>

        <section className="invest-amount-section">
          <h3>Investment Amount</h3>

          <p>
            (How much would you like to invest in this company?)
          </p>

          <input
            className="invest-amount-input"
            type="text"
            min="1"
            placeholder="| UPLOAD HERE"
            required
          />
        </section>

        <div className="invest-submit-section">
          <button type="submit">
            Submit <SendHorizontal size={17} />
          </button>
        </div>
      </form>
    </main>
    </div>
    </div>
  );
}

export default InvestNow; */