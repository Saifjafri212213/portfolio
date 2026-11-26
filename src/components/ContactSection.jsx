import { useState } from 'react';
import { Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ContactSection() {
  const { contact } = portfolioData;

  const [copiedKey, setCopiedKey] = useState(null);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  const copyText = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2000);
    } catch {
      setStatusMsg(`Copy unavailable — use ${value}`);
    }
  };

  const buildFormattedBody = () => {
    const lines = [
      name.trim() ? `From: ${name.trim()}` : null,
      senderEmail.trim() ? `Reply-To: ${senderEmail.trim()}` : null,
      '',
      message.trim(),
    ].filter((line) => line !== null);
    return lines.join('\n').trim();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) {
      setStatusMsg('Please enter a short message before sending.');
      return;
    }

    const finalSubject =
      subject.trim() ||
      (name.trim() ? `Portfolio Inquiry from ${name.trim()}` : 'Portfolio Inquiry');
    const finalBody = buildFormattedBody();
    const mailtoUrl = `mailto:${contact.email}?subject=${encodeURIComponent(
      finalSubject
    )}&body=${encodeURIComponent(finalBody)}`;

    setStatusMsg('Opening your default email client with your message pre-filled.');
    window.location.href = mailtoUrl;
  };

  const handleCopyMessage = async () => {
    if (!message.trim()) {
      setStatusMsg('Write a message first, then copy or open your email app.');
      return;
    }
    const finalSubject = subject.trim() || 'Portfolio Inquiry';
    const fullText = `To: ${contact.email}\nSubject: ${finalSubject}\n\n${buildFormattedBody()}`;
    await copyText('message', fullText);
    setStatusMsg('Formatted message copied to clipboard.');
  };

  const telHref = `tel:${contact.phone.replace(/\s+/g, '')}`;

  return (
    <section
      className="section-container"
      id="contact"
      aria-labelledby="contact-heading"
    >
      <span className="section-eyebrow">{contact.eyebrow}</span>
      <h2 className="section-heading" id="contact-heading">
        {contact.heading}
      </h2>
      <p className="explore-lead" style={{ maxWidth: '64ch' }}>
        {contact.summary}
      </p>

      <div className="contact-grid">
        {/* Direct Contact Channels */}
        <div className="contact-channels">
          <div className="contact-channel-card">
            <div className="contact-channel-top">
              <span className="contact-channel-label">
                <Mail size={15} aria-hidden="true" />
                Email
              </span>
              <button
                type="button"
                className="copy-mini-btn"
                onClick={() => copyText('email', contact.email)}
                aria-label="Copy email address"
              >
                {copiedKey === 'email' ? (
                  <>
                    <Check size={14} aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy size={14} aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <a className="contact-primary-link" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          </div>

          <div className="contact-channel-card">
            <div className="contact-channel-top">
              <span className="contact-channel-label">
                <Phone size={15} aria-hidden="true" />
                Phone
              </span>
              <button
                type="button"
                className="copy-mini-btn"
                onClick={() => copyText('phone', contact.phone)}
                aria-label="Copy phone number"
              >
                {copiedKey === 'phone' ? (
                  <>
                    <Check size={14} aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy size={14} aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <a className="contact-primary-link" href={telHref}>
              {contact.phone}
            </a>
          </div>

          <div className="contact-channel-card">
            <div className="contact-channel-top">
              <span className="contact-channel-label">
                <MapPin size={15} aria-hidden="true" />
                Location &amp; Profiles
              </span>
            </div>
            <div className="contact-location">{contact.location}</div>
            <div className="contact-handles-list">
              {contact.handles.map((handle) => (
                <div key={handle.label} className="contact-handle-row">
                  <span className="contact-handle-key">{handle.label}</span>
                  {handle.url ? (
                    <a
                      href={handle.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-handle-val"
                    >
                      {handle.value}
                    </a>
                  ) : (
                    <span className="contact-handle-val">{handle.value}</span>
                  )}
                  <button
                    type="button"
                    className="copy-mini-btn"
                    onClick={() => copyText(handle.label, handle.value)}
                    aria-label={`Copy ${handle.label} handle`}
                  >
                    {copiedKey === handle.label ? (
                      <>
                        <Check size={13} aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy size={13} aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Compose Message Form */}
        <form
          className="contact-form-card"
          onSubmit={handleSubmit}
          noValidate
          aria-label="Compose a message"
        >
          <div className="contact-form-header">
            <span className="meta-label" style={{ marginBottom: 0 }}>
              Quick Message
            </span>
            <span className="contact-form-note">Opens email app or copies text</span>
          </div>

          <div className="contact-form-row">
            <div className="contact-field">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Rivera"
                autoComplete="name"
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email">Your Email</label>
              <input
                id="contact-email"
                type="email"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
              />
            </div>
          </div>

          <div className="contact-field">
            <label htmlFor="contact-subject">Subject</label>
            <input
              id="contact-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Project collaboration / Full-stack role"
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share what you're building or how I can help..."
              required
            />
          </div>

          <div className="contact-btn-row">
            <button type="submit" className="cube-trigger-btn">
              <Send size={16} aria-hidden="true" />
              Open Email App
            </button>
            <button
              type="button"
              className="cube-trigger-btn is-secondary"
              onClick={handleCopyMessage}
            >
              {copiedKey === 'message' ? (
                <>
                  <Check size={16} aria-hidden="true" />
                  Message Copied
                </>
              ) : (
                <>
                  <Copy size={16} aria-hidden="true" />
                  Copy Message
                </>
              )}
            </button>
          </div>

          {statusMsg && (
            <p className="contact-status" role="status" aria-live="polite">
              {statusMsg}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
