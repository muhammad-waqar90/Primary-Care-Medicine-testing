'use client';

import { useState } from 'react';
import styles from './newsletter-section.module.css';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot check
    if (honeypot) return;

    if (!email.trim()) {
      setError('Email is required');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setError('');
    setSubmitStatus('submitting');

    // TODO: Wire to newsletter service (e.g., Mailchimp, ConvertKit)
    setTimeout(() => {
      setSubmitStatus('success');
      setEmail('');
    }, 1000);
  };

  return (
    <section
      className={`w-full ${styles.section}`}
      style={{ backgroundImage: "url('/images/newsletter-bg.png')" }}
    >
      <div
        className={`mx-auto px-4 py-8 sm:py-0 h-full flex flex-col justify-center ${styles.container}`}
      >
        <h2
          className={`text-white mb-4 sm:mb-6 text-[22px] sm:text-[26px] lg:text-[30px] ${styles.title}`}
        >
          Never miss an update, subscribe to our newsletter.
        </h2>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6"
          noValidate
        >
          <input
            type="text"
            name="website"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            style={{ display: 'none' }}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          <div className="flex flex-col">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              required
              aria-label="Email address"
              aria-invalid={!!error}
              className={`bg-transparent text-white placeholder-white/80 outline-none border-b border-white pb-2 ${styles.emailInput}`}
            />
            {error && <p className={styles.errorText}>{error}</p>}
            {submitStatus === 'success' && (
              <p className={styles.successText}>Subscribed successfully!</p>
            )}
          </div>
          <button
            type="submit"
            disabled={submitStatus === 'submitting'}
            className={`text-white flex items-center justify-center shrink-0 ${styles.submitButton} ${submitStatus === 'submitting' ? styles.submitButtonDisabled : ''}`}
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
