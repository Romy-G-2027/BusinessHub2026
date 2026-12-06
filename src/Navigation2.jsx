
import './Navigation2.css';
import './Notifications.css';

import { useState } from 'react';
import { ShoppingCart, Bell, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';

import Notifications from './Notifications';

function Navigation2() {

    const [showNotifications, setShowNotifications] = useState(false);

    function toggleNotifications() {
        setShowNotifications(!showNotifications);
    }

    function closeNotifications() {
        setShowNotifications(false);
    }

    return (
        <header className="Navigation Navigation2">

            {/* LOGO */}

            <Link to="/">
                <img
                    src="/Images/Logo.png"
                    alt="Logo"
                    id="Logo"
                />
            </Link>


            {/* NAVIGATION LINKS */}

            <nav className="LinksNav">

                <Link to="/">Home</Link>

                <Link to="/Marketplace">Marketplace</Link>

                <Link to="/Investments">Investments</Link>

                <Link to="/Forms">Forms</Link>

                <Link to="/ContactUs">Contact Us</Link>

            </nav>


            {/* RIGHT SIDE ICONS */}

            <div className="NavR">

                <Link to="/MyCart" className="nI">
                    <ShoppingCart size={30} />
                </Link>


                <span
                    className="nI"
                    onClick={toggleNotifications}
                    style={{ cursor: 'pointer' }}
                >
                    <Bell size={30} />
                </span>


                <Link to="/Login" className="nI">
                    <UserRound size={30} />
                </Link>

            </div>


            {/* NOTIFICATIONS POPUP */}

            {showNotifications && (
                <Notifications
                    closeNotifications={closeNotifications}
                />
            )}

        </header>
    );
}

export default Navigation2;
