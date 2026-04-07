"use client";

import { useState } from "react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log("Subscribing:", email);
  };

  return (
    <section
      className="w-full"
      style={{
        height: "232px",
        backgroundImage: "url('/images/newsletter-bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-4 h-full flex flex-col justify-center">
        <h2
          className="text-white mb-6"
          style={{
            fontFamily: "'Agenda', 'Inter', sans-serif",
            fontSize: "30px",
            fontWeight: 400,
          }}
        >
          Never miss an update, subscribe to our newsletter.
        </h2>

        <form onSubmit={handleSubmit} className="flex items-center gap-6">
          <input
            type="email"
            placeholder="Enter you email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-transparent text-white placeholder-white/80 outline-none border-b border-white pb-2"
            style={{
              fontFamily: "'Agenda', 'Inter', sans-serif",
              fontSize: "19px",
              fontWeight: 400,
              width: "400px",
            }}
          />
          <button
            type="submit"
            className="text-white flex items-center justify-center shrink-0"
            style={{
              backgroundColor: "#6914FF",
              fontFamily: "'Agenda', 'Inter', sans-serif",
              fontSize: "19px",
              fontWeight: 600,
              width: "121px",
              height: "44px",
              borderRadius: "200px",
            }}
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
