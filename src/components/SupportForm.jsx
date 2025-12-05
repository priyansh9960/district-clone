import React, { useMemo, useState } from 'react';

const SupportForm = () => {
  let user = null;
  try { user = JSON.parse(localStorage.getItem('authUser')); } catch {}

  const [category, setCategory] = useState('Movies');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState(user ? `${user.countryCode || '+91'} ${user.phone}` : '');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const valid = useMemo(() => {
    const okName = name.trim().length >= 2;
    const okEmail = /.+@.+\..+/.test(email.trim());
    const okMobile = mobile.trim().length >= 8;
    const okMsg = message.trim().length >= 10;
    return okName && okEmail && okMobile && okMsg;
  }, [name, email, mobile, message]);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!valid) return;
    const req = { id: Date.now(), category, name, email, mobile, message };
    try {
      const prev = JSON.parse(localStorage.getItem('supportRequests') || '[]');
      prev.push(req);
      localStorage.setItem('supportRequests', JSON.stringify(prev));
    } catch {}
    setSubmitted(true);
  };

  return (
    <div className="container">
      <div className="support-page">
        <div className="support-title">How can we help you?</div>
        <div className="support-grid">
          <form className="support-form" onSubmit={onSubmit}>
            <select className="support-input" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option>Movies</option>
              <option>Events</option>
              <option>Dining</option>
              <option>Other</option>
            </select>
            <input className="support-input" placeholder="Full name *" value={name} onChange={(e) => setName(e.target.value)} />
            <input className="support-input" placeholder="Email address *" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input className="support-input" placeholder="Mobile number *" value={mobile} onChange={(e) => setMobile(e.target.value)} />
            <textarea className="support-textarea" placeholder="Briefly describe your issue here *" value={message} onChange={(e) => setMessage(e.target.value)} />
            <button className="btn btn-dark" type="submit" disabled={!valid}>Submit</button>
            {submitted && <div className="support-success">Submitted. Our team will reach out.</div>}
          </form>
          <div className="support-info">
            <div className="support-info-title">Issue with your booking?</div>
            <div className="support-info-text">Open the District app → Go to your profile → Tap 'Chat with us' under the Support section to connect with our customer support team for faster assistance.</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportForm;
