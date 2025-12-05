import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ProfileSidebar = ({ onClose }) => {
  const navigate = useNavigate();
  let user = null;
  try { user = JSON.parse(localStorage.getItem('authUser')); } catch {}

  useEffect(() => {
    try { document.body.classList.add('modal-open'); } catch {}
    return () => { try { document.body.classList.remove('modal-open'); } catch {} };
  }, []);

  const logout = () => {
    try { localStorage.removeItem('authUser'); } catch {}
    onClose();
    navigate(0);
  };

  return (
    <div className="profile-sidebar-overlay" onClick={onClose}>
      <div className="profile-sidebar" onClick={(e) => e.stopPropagation()}>
        <div className="profile-header">
          <button className="back-btn" onClick={onClose}>←</button>
          <div className="profile-title">Profile</div>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="profile-hero">
          <div className="profile-avatar">U</div>
          <div className="profile-identity">
            <div className="profile-name">User</div>
            <div className="profile-phone">{user ? `${user.countryCode || '+91'} ${user.phone}` : '+91 XXXXXXXX'}</div>
          </div>
        </div>

        <div className="profile-section">
          <div className="profile-row" onClick={() => navigate('/bookings')}>
            <span className="row-icon">🧾</span>
            <span className="row-title">View all bookings</span>
            <span className="row-chevron">›</span>
          </div>
        </div>

        <div className="profile-section">
          <div className="profile-section-title">Support</div>
          <div className="profile-row" onClick={() => navigate('/support')}>
            <span className="row-icon">💬</span>
            <span className="row-title">Chat with us</span>
            <span className="row-chevron">›</span>
          </div>
        </div>

        <div className="profile-section">
          <div className="profile-section-title">More</div>
          <div className="profile-row" onClick={() => window.open('#', '_blank')}>
            <span className="row-icon">📄</span>
            <span className="row-title">Terms & Conditions</span>
            <span className="row-chevron">›</span>
          </div>
          <div className="profile-row" onClick={() => window.open('#', '_blank')}>
            <span className="row-icon">🛡️</span>
            <span className="row-title">Privacy Policy</span>
            <span className="row-chevron">›</span>
          </div>
        </div>

        <div className="profile-section">
          <div className="profile-row danger" onClick={logout}>
            <span className="row-icon">↩️</span>
            <span className="row-title">Logout</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSidebar;
