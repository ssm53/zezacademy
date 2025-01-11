// "use client";

// import { useState } from "react";

// const Navbar = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   return (
//     <nav className="bg-black text-white w-full flex items-center justify-between px-6 py-4 font-sans">
//       {/* Logo */}
//       <div className="flex items-center">
//         <span className="text-lg font-bold">YOUR LOGO</span>
//       </div>

//       {/* Hamburger Menu */}
//       <button
//         className="md:hidden text-white"
//         onClick={() => setIsMenuOpen(!isMenuOpen)}
//       >
//         <svg
//           xmlns="http://www.w3.org/2000/svg"
//           fill="none"
//           viewBox="0 0 24 24"
//           stroke="currentColor"
//           className="w-6 h-6"
//         >
//           {isMenuOpen ? (
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth="2"
//               d="M6 18L18 6M6 6l12 12"
//             />
//           ) : (
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth="2"
//               d="M4 6h16M4 12h16m-7 6h7"
//             />
//           )}
//         </svg>
//       </button>

//       {/* Mobile Menu */}
//       <div
//         className={`${
//           isMenuOpen ? "block" : "hidden"
//         } absolute top-16 left-0 w-full bg-black z-10 md:hidden`}
//       >
//         <ul className="flex flex-col items-center space-y-4 py-4 text-[#a4b1d2]">
//           <li>
//             <a href="#twitter" className="hover:underline">
//               What You Get
//             </a>
//           </li>
//           <li>
//             <a href="#case-studies" className="hover:underline">
//               Testimonials
//             </a>
//           </li>
//           <li>
//             <a href="#how-it-works" className="hover:underline">
//               Pricing
//             </a>
//           </li>
//           <li>
//             <a href="#blog" className="hover:underline">
//               Other Services
//             </a>
//           </li>
//           <li>
//             <a href="#contact" className="hover:underline">
//               Contact Us
//             </a>
//           </li>
//           <li>
//             <button className="bg-gradient-to-r from-teal-400 to-blue-600 py-2 px-4 rounded text-white font-medium">
//               Book Intro Call
//             </button>
//           </li>
//         </ul>
//       </div>

//       {/* Desktop Menu */}
//       <ul className="hidden md:flex md:items-center md:space-x-8 text-sm font-medium text-[#a4b1d2]">
//         <li>
//           <a href="#twitter" className="hover:underline">
//             What You Get
//           </a>
//         </li>
//         <li>
//           <a href="#case-studies" className="hover:underline">
//             Testimonials
//           </a>
//         </li>
//         <li>
//           <a href="#how-it-works" className="hover:underline">
//             Pricing
//           </a>
//         </li>
//         <li>
//           <a href="#blog" className="hover:underline">
//             Other Services
//           </a>
//         </li>
//         <li>
//           <a href="#contact" className="hover:underline">
//             Contact Us
//           </a>
//         </li>
//       </ul>

//       {/* CTA Button */}
//       <button className="hidden md:block bg-gradient-to-r from-teal-400 to-blue-600 py-2 px-4 rounded text-white font-medium">
//         Book Intro Call
//       </button>
//     </nav>
//   );
// };

// export default Navbar;

"use client";

import { useState } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Smooth Scroll Handler
  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false); // Close mobile menu after scroll
    }
  };

  return (
    <nav className="bg-black text-white w-full flex items-center justify-between px-6 py-4 font-sans">
      {/* Logo */}
      <div className="flex items-center space-x-3">
        <img
          src="/images/aaa-logo.jpg"
          alt="ZEZ Solutions Logo"
          className="w-10 h-10 object-contain"
        />
        <span className="text-lg font-bold">ZEZ SOLUTIONS</span>
      </div>

      {/* Hamburger Menu */}
      <button
        className="md:hidden text-white"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          className="w-6 h-6"
        >
          {isMenuOpen ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M6 18L18 6M6 6l12 12"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16m-7 6h7"
            />
          )}
        </svg>
      </button>

      {/* Mobile Menu */}
      <div
        className={`${
          isMenuOpen ? "block" : "hidden"
        } absolute top-16 left-0 w-full bg-black z-10 md:hidden`}
      >
        <ul className="flex flex-col items-center space-y-4 py-4 text-[#a4b1d2]">
          <li>
            <button
              onClick={() => handleScroll("further-points")}
              className="hover:underline"
            >
              What You Get
            </button>
          </li>
          <li>
            <button
              onClick={() => handleScroll("testimonials")}
              className="hover:underline"
            >
              Testimonials
            </button>
          </li>
          <li>
            <button
              onClick={() => handleScroll("pricing")}
              className="hover:underline"
            >
              Pricing
            </button>
          </li>
          <li>
            <button
              onClick={() => handleScroll("other-services")}
              className="hover:underline"
            >
              Other Services
            </button>
          </li>
          <li>
            <button
              onClick={() => handleScroll("contact-us")}
              className="hover:underline"
            >
              Contact Us
            </button>
          </li>
          <li>
            <button
              className="bg-gradient-to-r from-teal-400 to-blue-600 py-2 px-4 rounded text-white font-medium"
              onClick={() => window.open("https://wa.me/60123397028", "_blank")}
            >
              Chat On Whatsapp →
            </button>
          </li>
        </ul>
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex md:items-center md:space-x-8 text-sm font-medium text-[#a4b1d2]">
        <li>
          <button
            onClick={() => handleScroll("further-points")}
            className="hover:underline"
          >
            What You Get
          </button>
        </li>
        <li>
          <button
            onClick={() => handleScroll("testimonials")}
            className="hover:underline"
          >
            Testimonials
          </button>
        </li>
        <li>
          <button
            onClick={() => handleScroll("pricing")}
            className="hover:underline"
          >
            Pricing
          </button>
        </li>
        <li>
          <button
            onClick={() => handleScroll("other-services")}
            className="hover:underline"
          >
            Other Services
          </button>
        </li>
        <li>
          <button
            onClick={() => handleScroll("contact-us")}
            className="hover:underline"
          >
            Contact Us
          </button>
        </li>
      </ul>

      {/* CTA Button */}
      <button
        className="hidden md:block bg-gradient-to-r from-teal-400 to-blue-600 py-2 px-4 rounded text-white font-medium"
        onClick={() => window.open("https://wa.me/60123397028", "_blank")}
      >
        Chat On Whatsapp →
      </button>
    </nav>
  );
};

export default Navbar;
