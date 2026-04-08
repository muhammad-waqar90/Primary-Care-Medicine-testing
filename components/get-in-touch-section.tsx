"use client";

import Image from "next/image";
import { useState } from "react";

export function GetInTouchSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      className="w-full bg-white relative overflow-hidden"
      style={{ height: "700px" }}
    >
      {/* Background shape */}
      <img
        src="/images/about-bg-shape.svg"
        alt=""
        style={{
          position: 'absolute',
          bottom: '0',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '100%',
          maxWidth: '1400px',
          pointerEvents: 'none',
          opacity: 0.6,
        }}
      />
      <div
        className="container mx-auto px-4 h-full flex items-center relative"
        style={{ maxWidth: "1280px", zIndex: 1 }}
      >
        <div className="flex items-center justify-between w-full gap-12">
          {/* Left Column - Text and Social Icons */}
          <div className="flex flex-col" style={{ maxWidth: "500px" }}>
            <h2
              className="font-sans"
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
            className="bg-white rounded-[20px]"
            style={{
              width: "610px",
              height: "530px",
              boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
              border: "1px solid rgba(0, 0, 0, 0.05)",
              padding: "48px",
            }}
          >
            <h3
              className="font-sans"
              style={{
                fontSize: "30px",
                color: "#24076D",
                marginBottom: "40px",
              }}
            >
              Contact Us
            </h3>

            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
              {/* Full Name Field */}
              <div>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full bg-transparent font-sans outline-none"
                  style={{
                    fontSize: "19px",
                    color: "#13043F",
                    borderBottom: "1px solid #13043F",
                    paddingBottom: "12px",
                  }}
                />
              </div>

              {/* Email Field */}
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-transparent font-sans outline-none"
                  style={{
                    fontSize: "19px",
                    color: "#13043F",
                    borderBottom: "1px solid #13043F",
                    paddingBottom: "12px",
                  }}
                />
              </div>

              {/* Message Field */}
              <div>
                <textarea
                  name="message"
                  placeholder="Message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full bg-transparent font-sans outline-none resize-none"
                  style={{
                    fontSize: "19px",
                    color: "#13043F",
                    borderBottom: "1px solid #13043F",
                    paddingBottom: "12px",
                  }}
                />
              </div>

              {/* Send Message Button */}
              <div className="mt-4">
                <button
                  type="submit"
                  className="text-white font-sans flex items-center justify-center"
                  style={{
                    backgroundColor: "#6914FF",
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
