"use client";

import {
  FaInstagram,
  FaYoutube,
  FaFacebook,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";

const ContactUs = () => {
  return (
    <section
      id="contact-us"
      className="bg-black text-white py-16 px-6 md:px-16"
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* Title */}
        <h2 className="text-3xl md:text-5xl font-bold">Contact Us</h2>
        <p className="mt-4 text-gray-400 text-lg">
          Have questions or want to work with us? Reach out via email, WhatsApp,
          or connect with us on social media.
        </p>

        {/* Contact Details */}
        <div className="mt-8 space-y-6">
          {/* Email */}
          <div className="flex flex-col items-center">
            <h3 className="text-xl font-semibold">Email</h3>
            <a
              href="mailto:your-email@example.com"
              className="text-teal-400 hover:underline"
            >
              shaun@zezsolutions.com
            </a>
          </div>

          {/* WhatsApp */}
          <div className="flex flex-col items-center">
            <h3 className="text-xl font-semibold">WhatsApp</h3>
            <a
              href="https://wa.me/1234567890"
              className="text-teal-400 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              +6 012 339 7028
            </a>
          </div>
        </div>

        {/* Social Media Links */}
        <div className="mt-12">
          <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
          <div className="flex justify-center space-x-6">
            {/* Instagram */}
            <a
              href="https://instagram.com/your-profile"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-400 hover:text-white text-2xl"
            >
              <FaInstagram />
            </a>

            {/* YouTube */}
            <a
              href="https://youtube.com/your-channel"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-400 hover:text-white text-2xl"
            >
              <FaYoutube />
            </a>

            {/* Facebook */}
            <a
              href="https://facebook.com/your-profile"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-400 hover:text-white text-2xl"
            >
              <FaFacebook />
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/shaun-shanil-menezes/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-400 hover:text-white text-2xl"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
