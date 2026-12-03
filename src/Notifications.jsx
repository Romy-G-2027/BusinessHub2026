import './Notifications.css';
import {
  TrendingUp,
  Building2,
  BriefcaseBusiness,
  X
} from 'lucide-react';

function Notifications({ onClose }) {
  return (
    <div className="notifications-popup">

      <div className="notifications-header">
        <h2>Notifications</h2>

        <button
          className="notifications-close"
          onClick={onClose}
          aria-label="Close notifications"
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
              Explore available investment opportunities and find
              your next chance to grow.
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
              Make sure your company information is complete so
              potential investors can learn more.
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
              Business Hub connects businesses with opportunities
              to grow and expand.
            </p>
          </div>

          <span className="unread-dot"></span>
        </div>

      </div>
    </div>
  );
}

export default Notifications;