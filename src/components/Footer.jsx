import React, { useState } from 'react';

const Footer = () => {
  const [logoIdx, setLogoIdx] = useState(0);
  const logoCandidates = [
    process.env.PUBLIC_URL + '/logo.svg',

    process.env.PUBLIC_URL + '/image.png'
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <img
              src={logoCandidates[logoIdx]}
              alt="App Logo"
              className="footer-logo-img"
              onError={(e) => {
                if (logoIdx < logoCandidates.length - 1) {
                  setLogoIdx(logoIdx + 1);
                } else {
                  e.target.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 44"><rect width="140" height="44" rx="6" fill="%23E23744"/><text x="70" y="24" text-anchor="middle" dominant-baseline="middle" fill="%23ffffff" font-size="14">Logo</text></svg>';
                }
              }}
            />
          </div>
          <ul className="footer-links-inline">
            <li><a href="#terms">Terms & Conditions</a></li>
            <li><a href="#privacy">Privacy Policy</a></li>
            <li><a href="#contact">Contact Us</a></li>
            <li><a href="#list">List your events</a></li>
          </ul>
          <div className="footer-qr">
            <img src="https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=district-app" alt="Download QR" />
            <div className="footer-qr-text">Scan to download the app</div>
          </div>
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          <p className="footer-legal">
            By accessing this page, you confirm that you have read, understood, and agreed to our Terms of Service, Cookie Policy, Privacy Policy, and Content Guidelines. All rights reserved.
          </p>
          <div className="footer-social">
            <a href="#chat" className="footer-social-item" aria-label="Chat">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 5h16v11H7l-3 3V5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
            <a href="#whatsapp" className="footer-social-item" aria-label="WhatsApp">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2a10 10 0 0 0-8.94 14.47L2 22l5.7-1.5A10 10 0 1 0 12 2z" stroke="currentColor" strokeWidth="2"/><path d="M8 9c1.5 3 4 4.5 7 5l1-2-2-1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
            <a href="#facebook" className="footer-social-item" aria-label="Facebook">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15 3h-3a4 4 0 0 0-4 4v3H6v4h2v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3V3z" fill="currentColor"/></svg>
            </a>
            <a href="#instagram" className="footer-social-item" aria-label="Instagram">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor"/></svg>
            </a>
            <a href="#x" className="footer-social-item" aria-label="X">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 4l16 16M20 4L4 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
            </a>
            <a href="#youtube" className="footer-social-item" aria-label="YouTube">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="7" width="18" height="10" rx="3" stroke="currentColor" strokeWidth="2"/><path d="M10 9l6 3-6 3V9z" fill="currentColor"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
