import './Payment.css';
import { X } from "lucide-react";
import { useEffect, useState } from "react";

function Payment({ isOpen, closePayment, onThirdNotification }) {
    return (
        <div className="payment">

            {isOpen && (
                <div className="payment-overlay">
                    <div className="payment-content">

                        <button
                            className="payment-close2"
                            onClick={closePayment}
                        >
                            <X size={30} />
                        </button>


            <h2 id="PaymentTitle">Payment</h2>

            <div id="applePay">
                <img src= "public/Images/Apple.png" alt="applePay" width="50" height="31" className="apple"/>
            </div>

            <div id="googlePay">
                <img src= "public/Images/google.png" alt="googlePay" className="google"/>
            </div>

            <p id="PaymentInfo">Billing Information*</p>
            <p className="email">Email*</p>
            <input className="emailB" type="search"  placeholder="| TYPE TEXT HERE" />
            <p className="firstname">First Name*</p>
            <input className="firstNameB" type="search"  placeholder="| TYPE TEXT HERE" />
            <p className="lastName">Last Name</p>
            <input className="lastNameB" type="search"  placeholder="| TYPE TEXT HERE" />
            <br/>

            {/* The next lines are a dropdown menu, however when it runs the selction area is too small so it doesn't 
            actually show the country names as choices */}

            <label htmlFor="category" className="country">Country*</label>
            <select className="categoryo" >
                <option value="Select">Select an option</option>
                <option value="Egypt">Egypt</option>
                <option value="Spain">Spain</option>
                <option value="England">England</option>
                <option value="United States"> United States</option>
                <option value="United States"> United States</option>

            </select>

            <br/>

            <label htmlFor="category" className="city">City*</label>
            <select className="categoryt" >
                <option value="Select">Select an option</option>
                <option value="UnionCity">Union City</option>
                <option value="LosAngles">Los Angles</option>
                <option value="othercity"> Other City</option>
            </select>

            <p className="PhoneNumber">Phone Number*</p>
            <input className="phoneNumberB" type="text"  placeholder="| TYPE PHONE NUMBER HERE" />

            <div className="PaymentCard">
                <p className="codeNumber">Code Number*</p>
                <input className="codeNumberB" type="text"  placeholder="0000 0000 0000 0000" />
                <p className="ExpirationDate">ExpirationDate*</p>
                <input className="ExpirationDateB" type="date"  placeholder="0000 0000 0000 0000" />
                <p className="CVVcode">CVV Code*</p>
                <input className="CVVCodeB" type="text"  placeholder="***" />
                <p className="BillingAdress">Billing Adress*</p>
                <input className="BillingAdressB" type="text"  placeholder="| TYPE BILLING ADRESS INPUT" />
            </div>
            
            <br/>
            <img src="public/Images/Visa.png" alt="Visa&MasterCard" className="visa"/>
            <button className="PAypal">
            <img src="public/Images/Paypal.png" alt="Paypal"  className="Paypal"/>
            </button>
            <button
                className="Purchase"
                onClick={() => {
                    console.log("PURCHASE BUTTON WORKS!");
                    onThirdNotification();
                }}
            >
                Purchase
            </button>
            <p className="or">OR</p>
            </div>
        </div>
        )}
    </div>
    );
}

export default Payment;