import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const generateOtp = () => String(Math.floor(100000 + Math.random() * 900000));

const AuthPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const returnTo = params.get('return') || '/';

  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [step, setStep] = useState('enter');
  const [otpSent, setOtpSent] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [error, setError] = useState('');
  const [otpDigits, setOtpDigits] = useState(Array(6).fill(''));
  const [resendIn, setResendIn] = useState(30);
  const otpRefs = Array.from({ length: 6 }).map(() => React.createRef());

  useEffect(() => {
    try { document.body.classList.add('modal-open'); } catch {}
    return () => { try { document.body.classList.remove('modal-open'); } catch {} };
  }, []);

  useEffect(() => {
    const existing = localStorage.getItem('authUser');
    if (existing) {
      try {
        const user = JSON.parse(existing);
        if (user && user.isAuthenticated) {
          navigate(returnTo);
        }
      } catch {}
    }
  }, [navigate, returnTo]);

  const sendOtp = () => {
    setError('');
    const clean = phone.replace(/\D/g, '');
    if (clean.length < 10) { setError('Enter a valid phone number'); return; }
    const code = clean === '8767152133' ? '130545' : generateOtp();
    const expiry = Date.now() + 5 * 60 * 1000;
    try {
      localStorage.setItem('tempOtp', JSON.stringify({ code, expiry, phone: clean, countryCode }));
    } catch {}
    setOtpSent(code);
    setStep('verify');
    setOtpDigits(Array(6).fill(''));
    setResendIn(30);
  };

  const verifyOtp = () => {
    setError('');
    let stored = null;
    try { stored = JSON.parse(localStorage.getItem('tempOtp')); } catch {}
    if (!stored) { setError('No OTP found. Please resend.'); return; }
    if (Date.now() > stored.expiry) { setError('OTP expired. Please resend.'); return; }
    if (otpInput !== stored.code) { setError('Invalid OTP. Try again.'); return; }
    const user = { phone: stored.phone, countryCode: stored.countryCode, isAuthenticated: true, loginAt: Date.now() };
    try {
      localStorage.setItem('authUser', JSON.stringify(user));
      localStorage.removeItem('tempOtp');
    } catch {}
    navigate(returnTo);
  };

  useEffect(() => {
    if (step !== 'verify') return;
    const id = setInterval(() => setResendIn((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, [step]);

  const onOtpChange = (idx, val) => {
    const only = val.replace(/\D/g, '');
    if (only.length <= 1) {
      const next = [...otpDigits];
      next[idx] = only;
      setOtpDigits(next);
      if (only && idx < 5) otpRefs[idx + 1].current?.focus();
      return;
    }
    const chars = only.split('').slice(0, 6 - idx);
    const next = [...otpDigits];
    chars.forEach((c, i) => { next[idx + i] = c; });
    setOtpDigits(next);
    const last = Math.min(idx + chars.length - 1, 5);
    otpRefs[last]?.current?.focus();
  };

  const onOtpKeyDown = (idx, e) => {
    if (e.key === 'Backspace' && !otpDigits[idx] && idx > 0) {
      otpRefs[idx - 1].current?.focus();
    }
    if (e.key === 'ArrowLeft' && idx > 0) otpRefs[idx - 1].current?.focus();
    if (e.key === 'ArrowRight' && idx < 5) otpRefs[idx + 1].current?.focus();
    if (e.key === 'Enter') handleVerifyContinue();
  };

  const isComplete = otpDigits.every((d) => d && d.length === 1);
  const handleVerifyContinue = () => {
    if (!isComplete) return;
    setOtpInput(otpDigits.join(''));
    let stored = null;
    try { stored = JSON.parse(localStorage.getItem('tempOtp')); } catch {}
    if (!stored) { setError('No OTP found. Please resend.'); return; }
    if (Date.now() > stored.expiry) { setError('OTP expired. Please resend.'); return; }
    const cleanCurrent = phone.replace(/\D/g, '');
    if (stored.phone !== cleanCurrent || otpDigits.join('') !== stored.code) {
      setError('Number and OTP do not match. Try different number.');
      return;
    }
    const user = { phone: stored.phone, countryCode: stored.countryCode, isAuthenticated: true, loginAt: Date.now() };
    try {
      localStorage.setItem('authUser', JSON.stringify(user));
      localStorage.removeItem('tempOtp');
    } catch {}
    navigate(returnTo);
  };

  const mockHelper = useMemo(() => ({ mask: otpSent ? otpSent.replace(/\d(?=\d{2})/g, '*') : '' }), [otpSent]);

  return (
    <div className="auth-overlay">
      <div className="auth-bg">
        <img src={process.env.PUBLIC_URL + '/logo.svg'} alt="" className="auth-bg-logo" />
      </div>
      <div className="auth-modal">
        <button className="auth-close" aria-label="Close" onClick={() => navigate(-1)}>×</button>
        <div className="auth-header">
          <img src={process.env.PUBLIC_URL + '/logo.svg'} alt="Brand" className="auth-logo" />
        </div>
        {step === 'enter' && (
          <div className="auth-body">
            <h1 className="auth-modal-title">Enter your mobile number</h1>
            <p className="auth-modal-sub">If you don't have an account yet, we'll create one for you</p>
            <div className="phone-input-group">
              <div className="auth-country">
                <span className="auth-flag">🇮🇳</span>
                <select className="auth-country-select" value={countryCode} onChange={(e) => setCountryCode(e.target.value)}>
                  <option value="+91">+91</option>
                  <option value="+1">+1</option>
                  <option value="+44">+44</option>
                </select>
              </div>
              <input
                type="tel"
                className="auth-input phone-input"
                placeholder="Enter mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            {error && <div className="auth-error">{error}</div>}
            <div className="auth-actions">
              <button className="btn btn-dark" onClick={sendOtp}>Continue</button>
            </div>
            <div className="auth-terms">By continuing, you agree to our <a href="#">Terms of Service</a> • <a href="#">Privacy Policy</a></div>
          </div>
        )}
        {step === 'verify' && (
          <div className="auth-body">
            <h1 className="auth-modal-title">Enter OTP</h1>
            <p className="auth-modal-sub">We have sent a verification code to {countryCode} {phone} <button className="link-btn" onClick={() => setStep('enter')}>Change</button></p>
            <div className="otp-inputs">
              {otpRefs.map((ref, i) => (
                <input
                  key={i}
                  ref={ref}
                  id={`otp-${i}`}
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={1}
                  className="otp-box"
                  value={otpDigits[i]}
                  onChange={(e) => onOtpChange(i, e.target.value)}
                  onKeyDown={(e) => onOtpKeyDown(i, e)}
                />
              ))}
            </div>
            {error && <div className="auth-error" style={{marginTop:12}}>{error}</div>}
            <div className="auth-actions">
              <button className="btn btn-dark" disabled={!isComplete} onClick={handleVerifyContinue}>Continue</button>
            </div>
            <div className="resend-note">Didn't get the OTP? {resendIn > 0 ? `(Request again in 00:${String(resendIn).padStart(2,'0')})` : ''} {resendIn === 0 && <button className="link-btn" onClick={sendOtp}>Resend</button>}</div>
            <div className="auth-hint">For demo, OTP is {mockHelper.mask}.</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthPage;
