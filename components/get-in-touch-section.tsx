"use client";

import Image from "next/image";
import { useState } from "react";

export function GetInTouchSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    message: "",
  });
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "Full name must be at least 2 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot check — bots fill this hidden field
    if (honeypot) return;

    if (!validateForm()) return;

    setSubmitStatus('submitting');

    // TODO: Wire to backend endpoint (e.g., Formspree, SendGrid, or custom API)
    // For now, simulate submission
    setTimeout(() => {
      setSubmitStatus('success');
      setFormData({ fullName: "", email: "", message: "" });
      setErrors({});
    }, 1000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error on change
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  return (
    <section
      className="w-full bg-white py-10 sm:py-16"
    >
      <div
        className="mx-auto px-4 flex items-center"
        style={{ maxWidth: "1392px" }}
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between w-full gap-8 md:gap-12">
          {/* Left Column - Text and Social Icons */}
          <div className="flex flex-col w-full md:w-auto" style={{ maxWidth: "500px" }}>
            <h2
              className="text-[36px] sm:text-[45px] lg:text-[55px]"
              style={{
                fontSize: "55px",
                color: "#24076D",
                lineHeight: 1.2,
                marginBottom: "24px",
              }}
            >
              Get in Touch
            </h2>

            <p
              className="font-sans"
              style={{
                fontSize: "19px",
                color: "#13043F",
                lineHeight: 1.6,
                marginBottom: "32px",
              }}
            >
              Have a question or need support? Our team is here to help you
              navigate our resources and ensure you have everything you need to
              thrive in your role.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Image
                  src="/images/icon-linkedin-dark.png"
                  alt="LinkedIn"
                  width={40}
                  height={40}
                  className="w-auto h-[40px]"
                />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
              >
                <Image
                  src="/images/icon-x-dark.png"
                  alt="X"
                  width={40}
                  height={40}
                  className="w-auto h-[40px]"
                />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <Image
                  src="/images/icon-facebook-dark.png"
                  alt="Facebook"
                  width={40}
                  height={40}
                  className="w-auto h-[40px]"
                />
              </a>
            </div>
          </div>

          {/* Right Column - Contact Form Card */}
          <div
            className="bg-white rounded-[20px] w-full md:w-auto"
            style={{
              maxWidth: "610px",
              boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
              border: "1px solid rgba(0, 0, 0, 0.05)",
              padding: "24px",
            }}
          >
            <h3
              className="text-[24px] sm:text-[30px]"
              style={{
                color: "#24076D",
                marginBottom: "40px",
              }}
            >
              Contact Us
            </h3>

            <form onSubmit={handleSubmit} className="flex flex-col gap-8" noValidate>
              {/* Honeypot — hidden from users, catches bots */}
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

              {/* Full Name Field */}
              <div>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  minLength={2}
                  aria-label="Full Name"
                  aria-invalid={!!errors.fullName}
                  className="w-full bg-transparent font-sans outline-none"
                  style={{
                    fontSize: "19px",
                    color: "#13043F",
                    borderBottom: errors.fullName ? "2px solid #E46159" : "1px solid #13043F",
                    paddingBottom: "12px",
                  }}
                />
                {errors.fullName && (
                  <p style={{ color: '#E46159', fontSize: '13px', marginTop: '4px' }}>{errors.fullName}</p>
                )}
              </div>

              {/* Email Field */}
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  aria-label="Email"
                  aria-invalid={!!errors.email}
                  className="w-full bg-transparent font-sans outline-none"
                  style={{
                    fontSize: "19px",
                    color: "#13043F",
                    borderBottom: errors.email ? "2px solid #E46159" : "1px solid #13043F",
                    paddingBottom: "12px",
                  }}
                />
                {errors.email && (
                  <p style={{ color: '#E46159', fontSize: '13px', marginTop: '4px' }}>{errors.email}</p>
                )}
              </div>

              {/* Message Field */}
              <div>
                <textarea
                  name="message"
                  placeholder="Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  minLength={10}
                  rows={4}
                  aria-label="Message"
                  aria-invalid={!!errors.message}
                  className="w-full bg-transparent font-sans outline-none resize-none"
                  style={{
                    fontSize: "19px",
                    color: "#13043F",
                    borderBottom: errors.message ? "2px solid #E46159" : "1px solid #13043F",
                    paddingBottom: "12px",
                  }}
                />
                {errors.message && (
                  <p style={{ color: '#E46159', fontSize: '13px', marginTop: '4px' }}>{errors.message}</p>
                )}
              </div>

              {/* Success Message */}
              {submitStatus === 'success' && (
                <p style={{ color: '#00AF9A', fontSize: '16px', fontWeight: 600 }}>
                  Thank you! Your message has been sent.
                </p>
              )}

              {/* Send Message Button */}
              <div className="mt-4">
                <button
                  type="submit"
                  disabled={submitStatus === 'submitting'}
                  className="text-white font-sans flex items-center justify-center"
                  style={{
                    backgroundColor: submitStatus === 'submitting' ? '#9CA3AF' : "#6914FF",
                    fontSize: "19px",
                    fontWeight: 600,
                    width: "187px",
                    height: "44px",
                    borderRadius: "200px",
                  }}
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
