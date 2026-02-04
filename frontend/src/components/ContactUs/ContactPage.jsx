import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

/*
  ContactPage.jsx - Enhanced version with improved UI and country selector
*/

const MAP_LAT = 10.945938;
const MAP_LNG = 76.993887;

const MAP_OPEN_URL = `https://www.google.com/maps/search/?api=1&query=${MAP_LAT},${MAP_LNG}`;
const MAP_EMBED_SRC = `https://www.google.com/maps?q=${MAP_LAT},${MAP_LNG}&z=17&output=embed`;

const API_ENDPOINT = "http://localhost:4000/api/send-whatsapp";

// Country codes data
const COUNTRY_CODES = [
  { code: "+91", flag: "🇮🇳", name: "India" },
  { code: "+1", flag: "🇺🇸", name: "USA" },
  { code: "+44", flag: "🇬🇧", name: "UK" },
  { code: "+971", flag: "🇦🇪", name: "UAE" },
  { code: "+65", flag: "🇸🇬", name: "Singapore" },
  { code: "+61", flag: "🇦🇺", name: "Australia" },
  { code: "+81", flag: "🇯🇵", name: "Japan" },
  { code: "+86", flag: "🇨🇳", name: "China" },
];

const ContactPage = () => {
  // form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);

  // UI state
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState("");

  const containerRef = useRef(null);
  useEffect(() => {
    // GSAP removed - no-op
  }, []);

  const validate = () => {
    if (!name.trim()) {
      setError("Please enter your name.");
      return false;
    }
    if (!email.trim()) {
      setError("Please enter your email address.");
      return false;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Please enter a valid email address.");
      return false;
    }
    if (!phone.trim()) {
      setError("Please enter your phone number.");
      return false;
    }
    if (!message.trim()) {
      setError("Please write a message.");
      return false;
    }
    setError("");
    return true;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    setLoading(true);
    setSuccess(null);
    setError("");

    try {
      const payload = { name, email, subject, phone: `${countryCode}${phone}`, message };

      const res = await fetch(API_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to send message. Please try again.");
      }

      setSuccess(true);
      // clear form
      setName("");
      setEmail("");
      setSubject("");
      setPhone("");
      setMessage("");
      setCountryCode("+91");

      setTimeout(() => setSuccess(null), 4000);
    } catch (err) {
      console.error(err);
      const errorMsg = err.message || "Network error. Please check your connection and try again.";
      setError(errorMsg);
      setSuccess(false);
      setTimeout(() => setError(""), 5000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div ref={containerRef} className="max-w-7xl mx-auto px-6 py-16 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start relative"
      >
        {/* LEFT: Info + Map */}
        <div className="lg:col-span-7 space-y-12">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-3xl lg:text-6xl font-bold text-[#0b0b0b] leading-[1.1] tracking-tight">
              We are always here to assist you with any crane or project
              <span className="block mt-2 text-orange-500">Questions</span>
            </h2>

            <p className="mt-6 text-gray-600 max-w-xl text-base md:text-lg leading-relaxed">
              Reach us through phone, WhatsApp or email. Fill the form on the right
              and we will respond promptly with a tailored solution.
            </p>
          </motion.div>

          {/* contact info grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative"
          >
            {[
              { icon: "📞", title: "Phone Number", value: "0123456789" },
              { icon: "✉️", title: "Email Address", value: "example@gmail.com" },
              { icon: "💬", title: "Whatsapp", value: "012-345-6789" },
              { icon: "📍", title: "Our Company", value: "Podanur, Tamil Nadu 641201" },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="flex items-start gap-4 p-5 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-orange-50 to-orange-100 flex items-center justify-center text-2xl flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#111827] mb-1">{item.title}</div>
                  <div className="text-sm text-gray-700">{item.value}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Clickable Google Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative"
          >
            <a
              href={MAP_OPEN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Google Maps"
              className="block rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transform hover:scale-[1.01] transition-all duration-300"
            >
              <div className="w-full h-64 md:h-72 lg:h-80 bg-gray-200">
                <iframe
                  title="Company location - exact coordinates"
                  src={MAP_EMBED_SRC}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                ></iframe>
              </div>
            </a>
            <p className="mt-3 text-xs text-gray-500 text-center">Click map to open in Google Maps</p>
          </motion.div>
        </div>

        {/* RIGHT: dark contact card */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="lg:col-span-5"
        >
          <motion.div
            whileHover={{ y: -8 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="bg-gradient-to-br from-[#0f0f10] to-[#1a1a1c] rounded-3xl p-8 md:p-10 shadow-2xl border border-white/5"
            style={{ minWidth: 320 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white">Get In Touch</h3>
            </div>

            <div className="space-y-5">
              {/* Name */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wide">
                  Name <span className="text-orange-500">*</span>
                </label>
                <input
                  aria-label="Your name"
                  className="mt-2 w-full rounded-lg border border-gray-700 bg-[#181818] px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  placeholder="Your Name..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </motion.div>

              {/* Email */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wide">
                  Email <span className="text-orange-500">*</span>
                </label>
                <input
                  type="email"
                  aria-label="Email"
                  className="mt-2 w-full rounded-lg border border-gray-700 bg-[#181818] px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  placeholder="example@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </motion.div>

              {/* Subject */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wide">Subject</label>
                <input
                  aria-label="Subject"
                  className="mt-2 w-full rounded-lg border border-gray-700 bg-[#181818] px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  placeholder="Title..."
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </motion.div>

              {/* Phone with country selector */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wide">
                  Phone Number <span className="text-orange-500">*</span>
                </label>
                <div className="mt-2 flex items-center gap-2">
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                      className="flex items-center gap-2 px-3 py-3 rounded-lg bg-[#151515] border border-gray-700 hover:border-gray-600 transition-all min-w-[90px]"
                    >
                      <span className="text-lg">
                        {COUNTRY_CODES.find((c) => c.code === countryCode)?.flag}
                      </span>
                      <span className="text-sm text-white font-medium">{countryCode}</span>
                      <svg
                        className={`w-4 h-4 text-gray-400 transition-transform ${
                          showCountryDropdown ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    <AnimatePresence>
                      {showCountryDropdown && (
                        <motion.div
                          initial={{ opacity: 0, y: -10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -10, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full mt-2 left-0 bg-[#1a1a1c] border border-gray-700 rounded-lg shadow-2xl z-50 overflow-hidden min-w-[200px]"
                        >
                          <div className="max-h-60 overflow-y-auto">
                            {COUNTRY_CODES.map((country) => (
                              <button
                                key={country.code}
                                type="button"
                                onClick={() => {
                                  setCountryCode(country.code);
                                  setShowCountryDropdown(false);
                                }}
                                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800 transition-colors text-left"
                              >
                                <span className="text-lg">{country.flag}</span>
                                <span className="text-sm text-white flex-1">{country.name}</span>
                                <span className="text-sm text-gray-400">{country.code}</span>
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <input
                    type="tel"
                    aria-label="Phone number"
                    className="flex-1 rounded-lg border border-gray-700 bg-[#181818] px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                    placeholder="0123456789"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </motion.div>

              {/* Message */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wide">
                  Message <span className="text-orange-500">*</span>
                </label>
                <textarea
                  aria-label="Message"
                  className="mt-2 w-full rounded-lg border border-gray-700 bg-[#181818] px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all resize-none"
                  rows={5}
                  placeholder="Type Here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </motion.div>

              {/* Error Message */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, y: -10, height: 0 }}
                    className="flex items-start gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg"
                  >
                    <svg className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    <div className="text-sm text-red-400 flex-1">{error}</div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Button */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <motion.button
                  type="button"
                  onClick={handleSubmit}
                  disabled={loading}
                  whileHover={{ scale: loading ? 1 : 1.02 }}
                  whileTap={{ scale: loading ? 1 : 0.98 }}
                  className={`w-full inline-flex items-center justify-center gap-3 rounded-full px-6 py-4 text-white font-semibold transition-all ${
                    loading
                      ? "bg-gray-700 cursor-not-allowed"
                      : success
                      ? "bg-green-600"
                      : "bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 shadow-lg hover:shadow-xl"
                  }`}
                  aria-label="Send Message"
                >
                  <AnimatePresence mode="wait">
                    {loading ? (
                      <motion.div
                        key="loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-3"
                      >
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                        </svg>
                        Sending...
                      </motion.div>
                    ) : success ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-3"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 00-1.414 0L8 12.586 4.707 9.293a1 1 0 10-1.414 1.414l4 4a1 1 0 001.414 0l8-8a1 1 0 000-1.414z" clipRule="evenodd" />
                        </svg>
                        Message Sent!
                      </motion.div>
                    ) : (
                      <motion.div
                        key="send"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-3"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M22 2L11 13" />
                          <path d="M22 2l-7 20-4-9-9-4 20-7z" />
                        </svg>
                        Send Message
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-6 text-xs text-gray-400 leading-relaxed"
            >
              By sending this message you agree that we may contact you on WhatsApp/Phone regarding your inquiry.
            </motion.p>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ContactPage;