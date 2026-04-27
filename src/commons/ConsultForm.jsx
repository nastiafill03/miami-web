import { useState } from 'react';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ConsultForm = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [emailError, setEmailError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setEmailError('Email is required!');
      return;
    }

    if (!emailPattern.test(email)) {
      setEmailError('Enter a valid email address');
      return;
    }

    setEmailError('');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="inputs">
        <input
          className="input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          name="user_name"
          placeholder="Name"
        />
        <input
          className="input"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setEmailError('');
          }}
          type="email"
          name="user_email"
          placeholder="Email"
          aria-invalid={emailError ? 'true' : 'false'}
        />
        {emailError && <p className="form-error">{emailError}</p>}
        <textarea
          className="message-input"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          name="message"
          placeholder="Message"
        />
      </div>

      <button className="submit" type="submit">
        Consultation
      </button>
    </form>
  );
};
