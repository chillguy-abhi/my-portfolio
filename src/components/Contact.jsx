"use client";

import { Mail } from "lucide-react";
import { FaGithub as Github, FaLinkedin as Linkedin, FaTwitter as Twitter } from "react-icons/fa";
import { useState } from "react";
import toast from "react-hot-toast";

const socialLinks = [
  { icon: Github, label: "GitHub", href: "https://github.com/chillguy-abhi" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/abhishek-bandooni-854577377/" },
  { icon: Twitter, label: "Twitter", href: "https://twitter.com/AbhishekBandooni" },
  { icon: Mail, label: "Email", href: "mailto:abhishekbandooni09@gmail.com" },
];

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = (data) => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (data.get("name").trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters.";
    }
    if (!emailRegex.test(data.get("email"))) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (data.get("message").trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters long.";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    // Run Validation
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.error("Please fix the errors in the form.");
      return;
    }

    setLoading(true);
    setErrors({}); // Clear errors on valid submission
    formData.append("access_key",process.env.NEXT_PUBLIC_WEB3FORMS_KEY);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        toast.success("Message sent successfully 🚀");
        e.target.reset();
      } else {
        toast.error("Something went wrong");
      }
    } catch (error) {
      toast.error("Network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="min-h-screen px-6 md:px-16 py-20 bg-black text-white scroll-mt-24">
      <h2 className="text-4xl font-bold text-center mb-12">
        Get In <span className="text-purple-400">Touch</span>
      </h2>

      <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
        {/* LEFT SIDE (Socials) */}
        <div>
          <p className="mb-8 text-gray-400 leading-relaxed">
            I'm always interested in hearing about new projects and opportunities.
          </p>
          <div className="space-y-4">
            {socialLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <a key={index} href={link.href} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:scale-105 transition duration-300">
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-white/10 text-purple-400">
                    <Icon size={20} />
                  </div>
                  <span className="text-white">{link.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        {/* RIGHT SIDE (FORM) */}
        <form onSubmit={handleSubmit} className="space-y-4 p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
          <div>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              className={`w-full p-3 rounded-lg bg-black/50 border ${errors.name ? 'border-red-500' : 'border-gray-700'} focus:border-purple-400 outline-none`}
            />
            {errors.name && <p className="text-red-500 text-xs mt-1 ml-1">{errors.name}</p>}
          </div>

          <div>
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              className={`w-full p-3 rounded-lg bg-black/50 border ${errors.email ? 'border-red-500' : 'border-gray-700'} focus:border-purple-400 outline-none`}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1 ml-1">{errors.email}</p>}
          </div>

          <div>
            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              className={`w-full p-3 rounded-lg bg-black/50 border ${errors.message ? 'border-red-500' : 'border-gray-700'} focus:border-purple-400 outline-none resize-none`}
            />
            {errors.message && <p className="text-red-500 text-xs mt-1 ml-1">{errors.message}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-linear-to-r from-blue-500 to-purple-500 rounded-lg flex justify-center items-center transition hover:opacity-90 disabled:opacity-50"
          >
            {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
}