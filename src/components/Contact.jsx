import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Contact() {
  const [contact, setContact] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/contact").then((res) => setContact(res.data));
  }, []);

  if (!contact) return null;

  return (
    <section id="contact" className="bg-gray-900 text-white py-16">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-6 text-pink-400">Contact Me</h2>
        <p className="mb-4">📧 {contact.email}</p>
        <p className="mb-4">📞 {contact.phone}</p>
        <p className="mb-8">📍 {contact.location}</p>

        <div className="flex justify-center gap-6">
          <a href={contact.social.github} className="hover:text-pink-400">GitHub</a>
          <a href={contact.social.linkedin} className="hover:text-pink-400">LinkedIn</a>
          <a href={contact.social.instagram} className="hover:text-pink-400">Instagram</a>
        </div>
      </div>
    </section>
  );
}
