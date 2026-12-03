
import './Navigation.css';
import './Notifications.css';

import { useState } from 'react';
import { ShoppingCart, Bell, TrendingUp, Building2, BriefcaseBusiness, X } from 'lucide-react';
import { Link } from 'react-router-dom';

function NavigationBar() {
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  return (
    <header className="Navigation">

      <Link to="/">
        <img
          src="/Images/Logo.png"
          alt="Logo"
          id="Logo"
        />
      </Link>

      <nav className="LinksNav">

        <Link to="/" id="Home">Home</Link>

        <Link to="/Marketplace" className="Marketplace">
          Marketplace
        </Link>

        <Link to="/Investments" className="Investments">
          Investments
        </Link>

        <Link to="/Forms" className="Forms">
          Forms
        </Link>

        <Link to="/Contact" className="ContactUs">
          Contact Us
        </Link>

      </nav>

      <div className="NavR">

        <Link to="/MyCart" className="nI">
          <ShoppingCart size={24} />
        </Link>

        {/* YOUR ORIGINAL BELL */}
        <Link
          to="/Notifications"
          className="nI"
          onClick={(e) => {
            e.preventDefault();
            setNotificationsOpen(!notificationsOpen);
          }}
        >
          <Bell size={24} />
        </Link>

        {/* NOTIFICATION POPUP */}
        {notificationsOpen && (
          <div className="notifications-popup">

            <div className="notifications-header">
              <h2>Notifications</h2>

              <button
                className="notifications-close"
                onClick={() => setNotificationsOpen(false)}
              >
                <X size={22} />
              </button>
            </div>

            <div className="notification-list">

              <div className="notification-item">
                <div className="notification-icon">
                  <TrendingUp size={23} />
                </div>

                <div className="notification-text">
                  <h3>Don't Miss Your Next Investment!</h3>
                  <p>
                    Explore available investment opportunities and
                    find your next chance to grow.
                  </p>
                </div>

                <span className="unread-dot"></span>
              </div>

              <div className="notification-item">
                <div className="notification-icon">
                  <Building2 size={23} />
                </div>

                <div className="notification-text">
                  <h3>Give Your Business the Spotlight</h3>
                  <p>
                    Make sure your company information is complete
                    so potential investors can learn more.
                  </p>
                </div>

                <span className="unread-dot"></span>
              </div>

              <div className="notification-item">
                <div className="notification-icon">
                  <BriefcaseBusiness size={23} />
                </div>

                <div className="notification-text">
                  <h3>Your Next Business Move Starts Here</h3>
                  <p>
                    Business Hub connects businesses with
                    opportunities to grow and expand.
                  </p>
                </div>

                <span className="unread-dot"></span>
              </div>

            </div>
          </div>
        )}

        <Link to="/Signin">
          <button>Sign Up</button>
        </Link>

        <Link to="/Login">
          <button>Log In</button>
        </Link>

      </div>

    </header>
  );
}

export default NavigationBar;


/*import './Navigation.css';
import {ShoppingCart, Bell} from "lucide-react"; 
// Line #2 is for all icons on page LIST ABOVE

function NavigationBar() {
    return (
        <header className= "Navigation">
           <img src="public/Images/Logo.png" alt="Logo" id="Logo"/> 
           <nav className="LinksNav">
            <a href="#home" id="Home">Home</a> 
            <a href="#Marketplace" className="Marketplace">Marketplace</a>
            <a href="#investments" className="Investments">Investments</a>
            <a href="#forms" className="Forms">Forms</a>
            <a href="#contact" className="ContactUs">Contact Us</a>
           </nav>
           <div className="NavR">
           <a href="#MyCart" className="nI"><ShoppingCart size={24} /> </a>
           <a href="#Notifications" className="nI"> <Bell size={24} /> </a>
           <button>Sign Up</button>
           <button>Log In</button>
           </div>
        </header>   
    );
}

export default NavigationBar */

/*import './Navigation.css';
import {ShoppingCart, Bell} from "lucide-react"; 
// Line #2 is for all icons on page LIST ABOVE

function NavigationBar() {
    return (
        <header className= "Navigation">
        <img src="public/Images/Logo.png" alt="Logo" id="Logo"/> 
        <nav className="navbar">
            <Link to="/">Home</Link>
            <Link to="/Marketplace">Marketplace</Link>
            <Link to="/Investments">Investments</Link>
            <Link to="/Forms">Forms</Link>
            <Link to="/Contact Us">Contact Us</Link>
        </nav>
        </header>   
    );
}

export default NavigationBar */


/*<nav className="LinksNav">
            <a href="#home" id="Home">Home</a> 
            <a href="#Marketplace" className="Marketplace">Marketplace</a>
            <a href="#investments" className="Investments">Investments</a>
            <a href="#forms" className="Forms">Forms</a>
            <a href="#contact" className="ContactUs">Contact Us</a>
           </nav>
           <div className="NavR">
           <a href="#MyCart" className="nI"><ShoppingCart size={24} /> </a>
           <a href="#Notifications" className="nI"> <Bell size={24} /> </a>
           <button>Sign Up</button>
           <button>Log In</button>*/