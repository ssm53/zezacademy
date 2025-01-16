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

// NEW NAVBAR 1

// "use client";

// import { useState } from "react";

// const Navbar = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   // Smooth Scroll Handler
//   const handleScroll = (id) => {
//     const section = document.getElementById(id);
//     if (section) {
//       section.scrollIntoView({ behavior: "smooth" });
//       setIsMenuOpen(false); // Close mobile menu after scroll
//     }
//   };

//   return (
//     <nav className="bg-black text-white w-full flex items-center justify-between px-6 py-4 font-sans">
//       {/* Logo */}
//       <div className="flex items-center space-x-3">
//         <img
//           src="/images/aaa-logo.jpg"
//           alt="ZEZ Solutions Logo"
//           className="w-10 h-10 object-contain"
//         />
//         <span className="text-lg font-bold">ZEZ AI</span>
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
//             <button
//               onClick={() => handleScroll("our-automations")}
//               className="hover:underline"
//             >
//               Our Automations
//             </button>
//           </li>
//           <li>
//             <button
//               onClick={() => handleScroll("testimonials")}
//               className="hover:underline"
//             >
//               Testimonials
//             </button>
//           </li>
//           <li>
//             <button
//               onClick={() => handleScroll("pricing")}
//               className="hover:underline"
//             >
//               Pricing
//             </button>
//           </li>
//           <li>
//             <button
//               onClick={() => handleScroll("faq")}
//               className="hover:underline"
//             >
//               FAQ
//             </button>
//           </li>
//           <li>
//             <button
//               className="bg-gradient-to-r from-teal-400 to-blue-600 py-2 px-4 rounded text-white font-medium"
//               onClick={() => window.open("https://wa.me/60123397028", "_blank")}
//             >
//               Chat On Whatsapp →
//             </button>
//           </li>
//         </ul>
//       </div>

//       {/* Desktop Menu */}
//       <ul className="hidden md:flex md:items-center md:space-x-8 text-sm font-medium text-[#a4b1d2]">
//         <li>
//           <button
//             onClick={() => handleScroll("our-automations")}
//             className="hover:underline"
//           >
//             Our Automations
//           </button>
//         </li>
//         <li>
//           <button
//             onClick={() => handleScroll("testimonials")}
//             className="hover:underline"
//           >
//             Testimonials
//           </button>
//         </li>
//         <li>
//           <button
//             onClick={() => handleScroll("pricing")}
//             className="hover:underline"
//           >
//             Pricing
//           </button>
//         </li>
//         <li>
//           <button
//             onClick={() => handleScroll("faq")}
//             className="hover:underline"
//           >
//             FAQ
//           </button>
//         </li>
//       </ul>

//       {/* CTA Button */}
//       <button
//         className="hidden md:block bg-gradient-to-r from-teal-400 to-blue-600 py-2 px-4 rounded text-white font-medium"
//         onClick={() => window.open("https://wa.me/60123397028", "_blank")}
//       >
//         Chat On Whatsapp →
//       </button>
//     </nav>
//   );
// };

// export default Navbar;

// // NEW NAVBAR 2
// "use client";

// import { useState } from "react";

// const Navbar = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   // Smooth Scroll Handler
//   const handleScroll = (id) => {
//     const section = document.getElementById(id);
//     if (section) {
//       section.scrollIntoView({ behavior: "smooth" });
//       setIsMenuOpen(false); // Close mobile menu after scroll
//     }
//   };

//   return (
//     <nav className="bg-black text-white w-full flex items-center justify-between px-6 py-4 font-sans sticky top-0 z-50">
//       {/* Logo and Branding */}
//       <div className="flex items-center space-x-3">
//         <img
//           src="/images/aaa-logo.jpg"
//           alt="ZEZ Solutions Logo"
//           className="w-10 h-10 object-contain"
//         />
//         <span className="text-lg font-bold">ZEZ AI</span>
//       </div>

//       {/* Desktop Announcement */}
//       <div className="hidden md:block text-center flex-grow">
//         <p className="text-teal-400 font-semibold text-sm md:text-base">
//           LIVE: ONLY 3 SPOTS LEFT FOR JAN
//         </p>
//       </div>

//       {/* Chat Button */}
//       <button
//         className="bg-gradient-to-r from-teal-400 to-blue-600 py-2 px-4 rounded text-white font-medium"
//         onClick={() => window.open("https://wa.me/60123397028", "_blank")}
//       >
//         Chat On Whatsapp →
//       </button>

//       {/* Mobile View (No Hamburger Menu) */}
//       <div className="md:hidden flex items-center justify-between w-full">
//         {/* Branding */}
//         {/* <div className="flex items-center space-x-3">
//           <img
//             src="/images/aaa-logo.jpg"
//             alt="ZEZ Solutions Logo"
//             className="w-8 h-8 object-contain"
//           />
//           <span className="text-lg font-bold">ZEZ AI</span>
//         </div> */}

//         {/* Announcement */}
//         <p className="text-teal-400 font-semibold text-sm">
//           LIVE: ONLY 3 SPOTS LEFT FOR JAN
//         </p>

//         {/* Chat Button */}
//         <button
//           className="bg-gradient-to-r from-teal-400 to-blue-600 py-2 px-4 rounded text-white font-medium ml-4"
//           onClick={() => window.open("https://wa.me/60123397028", "_blank")}
//         >
//           Chat On Whatsapp →
//         </button>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

// // new navbar 3
// "use client";

// const Navbar = () => {
//   return (
//     <nav className="bg-black text-white w-full flex items-center justify-between px-6 py-4 font-sans sticky top-0 z-50">
//       {/* Logo and Branding */}
//       <div className="flex items-center space-x-3">
//         <img
//           src="/images/aaa-logo.jpg"
//           alt="ZEZ Solutions Logo"
//           className="w-10 h-10 object-contain"
//         />
//         <span className="text-lg font-bold">ZEZ AI</span>
//       </div>

//       {/* Desktop View */}
//       <div className="hidden md:flex items-center justify-between w-full">
//         {/* Announcement */}
//         <p className="text-teal-400 font-semibold text-sm md:text-base flex-grow text-center">
//           LIVE: ONLY 3 SPOTS LEFT FOR JAN
//         </p>

//         {/* Chat Button */}
//         <button
//           className="bg-gradient-to-r from-teal-400 to-blue-600 py-2 px-4 rounded text-white font-medium"
//           onClick={() => window.open("https://wa.me/60123397028", "_blank")}
//         >
//           Chat On Whatsapp →
//         </button>
//       </div>

//       {/* Mobile View */}
//       <div className="md:hidden flex items-center justify-between w-full">
//         {/* Announcement */}
//         <p className="text-teal-400 font-semibold text-sm">
//           LIVE: ONLY 3 SPOTS LEFT FOR JAN
//         </p>

//         {/* Chat Button */}
//         <button
//           className="bg-gradient-to-r from-teal-400 to-blue-600 py-2 px-4 rounded text-white font-medium ml-4"
//           onClick={() => window.open("https://wa.me/60123397028", "_blank")}
//         >
//           Chat On Whatsapp →
//         </button>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

// // new navbar 4
// "use client";

// const Navbar = () => {
//   return (
//     <nav className="bg-black text-white w-full flex items-center justify-between px-6 py-4 font-sans sticky top-0 z-50">
//       {/* Logo and Branding */}
//       <div className="flex items-center space-x-2">
//         <img
//           src="/images/aaa-logo.jpg"
//           alt="ZEZ Solutions Logo"
//           className="w-8 h-8 object-contain"
//         />
//         <span className="text-lg font-bold whitespace-nowrap">ZEZ AI</span>
//       </div>

//       {/* Desktop View */}
//       <div className="hidden md:flex items-center justify-between w-full">
//         {/* Announcement */}
//         <p className="text-teal-400 font-semibold text-sm md:text-base flex-grow text-center">
//           ONLY 3 SPOTS LEFT FOR JAN
//         </p>

//         {/* Chat Button */}
//         <button
//           className="bg-gradient-to-r from-teal-400 to-blue-600 py-2 px-4 rounded text-white text-sm font-medium"
//           onClick={() => window.open("https://wa.me/60123397028", "_blank")}
//         >
//           Chat On Whatsapp →
//         </button>
//       </div>

//       {/* Mobile View */}
//       <div className="md:hidden flex items-center justify-between w-full">
//         {/* Announcement */}
//         <p className="text-teal-400 font-semibold text-xs">
//           ONLY 3 SPOTS LEFT FOR JAN
//         </p>

//         {/* Chat Button */}
//         <button
//           className="bg-gradient-to-r from-teal-400 to-blue-600 py-1.5 px-3 rounded text-white text-xs font-medium ml-4"
//           onClick={() => window.open("https://wa.me/60123397028", "_blank")}
//         >
//           Chat →
//         </button>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

// // new navbar 5
// "use client";

// const Navbar = () => {
//   return (
//     <nav className="bg-black text-white w-full flex items-center justify-between px-4 py-3 font-sans sticky top-0 z-50">
//       {/* Logo and Branding */}
//       <div className="flex items-center space-x-2">
//         <img
//           src="/images/aaa-logo.jpg"
//           alt="ZEZ Solutions Logo"
//           className="w-8 h-8 object-contain"
//         />
//         <span className="text-lg font-bold whitespace-nowrap">ZEZ AI</span>
//       </div>

//       {/* Mobile and Desktop View */}
//       <div className="flex items-center justify-between flex-grow ml-4">
//         {/* Announcement */}
//         <p className="text-teal-400 font-semibold text-xs text-center flex-grow md:flex-none md:text-sm">
//           ONLY 3 SPOTS LEFT FOR JAN
//         </p>

//         {/* Chat Button */}
//         <button
//           className="bg-gradient-to-r from-teal-400 to-blue-600 py-1.5 px-3 rounded text-white text-xs font-medium ml-4"
//           onClick={() => window.open("https://wa.me/60123397028", "_blank")}
//         >
//           Chat →
//         </button>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

// // new navbar6

// "use client";

// const Navbar = () => {
//   return (
//     <nav className="bg-black text-white w-full flex items-center justify-between px-4 py-3 font-sans sticky top-0 z-50">
//       {/* Logo and Branding */}
//       <div className="flex items-center space-x-2">
//         <img
//           src="/images/aaa-logo.jpg"
//           alt="ZEZ Solutions Logo"
//           className="w-8 h-8 object-contain"
//         />
//         <span className="text-lg font-bold whitespace-nowrap">ZEZ AI</span>
//       </div>

//       {/* Mobile and Desktop View */}
//       <div className="flex items-center justify-between flex-grow ml-4">
//         {/* Announcement */}
//         <p className="text-teal-400 font-semibold text-xs md:text-sm text-center md:flex-grow md:text-base">
//           ONLY 3 SPOTS LEFT FOR JAN
//         </p>

//         {/* Chat Button */}
//         <button
//           className="bg-gradient-to-r from-teal-400 to-blue-600 py-1.5 px-3 md:py-2 md:px-5 rounded text-white text-xs md:text-sm font-medium ml-4"
//           onClick={() => window.open("https://wa.me/60123397028", "_blank")}
//         >
//           Chat →
//         </button>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

// // newnavbar7
// "use client";

// const Navbar = () => {
//   return (
//     <nav className="bg-black text-white w-full flex items-center px-4 py-3 font-sans sticky top-0 z-50">
//       {/* Logo and Branding */}
//       <div className="flex items-center space-x-2">
//         <img
//           src="/images/aaa-logo.jpg"
//           alt="ZEZ Solutions Logo"
//           className="w-8 h-8 object-contain"
//         />
//         <span className="text-lg font-bold whitespace-nowrap">ZEZ AI</span>
//       </div>

//       {/* Mobile and Desktop View */}
//       <div className="flex items-center justify-center flex-grow ml-4 md:justify-between">
//         {/* Announcement */}
//         <p className="text-teal-400 font-semibold text-xs md:text-sm text-center">
//           ONLY 3 SPOTS LEFT FOR JAN
//         </p>
//       </div>

//       {/* Chat Button */}
//       <button
//         className="bg-gradient-to-r from-teal-400 to-blue-600 py-1.5 px-3 md:py-2 md:px-5 rounded text-white text-xs md:text-sm font-medium ml-4"
//         onClick={() => window.open("https://wa.me/60123397028", "_blank")}
//       >
//         Chat →
//       </button>
//     </nav>
//   );
// };

// export default Navbar;

// // new navbar 8 - almost ok
// "use client";

// const Navbar = () => {
//   return (
//     <nav className="bg-black text-white w-full flex justify-between items-center px-4 py-3 font-sans sticky top-0 z-50">
//       {/* Logo and Branding */}
//       <div className="flex items-center space-x-2">
//         <img
//           src="/images/aaa-logo.jpg"
//           alt="ZEZ Solutions Logo"
//           className="w-8 h-8 object-contain"
//         />
//         <span className="text-lg font-bold whitespace-nowrap">ZEZ AI</span>
//       </div>

//       {/* Announcement */}
//       <div className="flex items-center">
//         <p className="text-teal-400 font-semibold text-xs md:text-sm text-center">
//           ONLY 3 SPOTS LEFT FOR JAN
//         </p>
//       </div>

//       {/* Chat Button */}
//       <div className="flex items-center">
//         <button
//           className="bg-gradient-to-r from-teal-400 to-blue-600 py-1.5 px-3 md:py-2 md:px-5 rounded text-white text-xs md:text-sm font-medium"
//           onClick={() => window.open("https://wa.me/60123397028", "_blank")}
//         >
//           Chat On Whatsapp →
//         </button>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

// new navbar 9 - make it smaller for iphone

"use client";

const Navbar = () => {
  return (
    <nav className="bg-black text-white w-full flex justify-between items-center px-3 py-2 md:px-4 md:py-3 font-sans sticky top-0 z-50">
      {/* Logo and Branding */}
      <div className="flex flex-col items-center space-x-2">
        {/* <img
          src="/images/aaa-logo.jpg"
          alt="ZEZ Solutions Logo"
          className="w-6 h-6 md:w-8 md:h-8 object-contain" // Smaller logo for mobile
        /> */}
        <p className="text-sm md:text-lg font-bold whitespace-nowrap">CAPPY</p>
        <p className="text-sm md:text-lg font-bold whitespace-nowrap">
          AUTOMATIONS
        </p>
      </div>

      {/* Announcement */}
      <div className="flex items-center">
        <p className="text-teal-400 font-semibold text-xs md:text-sm text-center">
          ONLY 3 SPOTS LEFT FOR JAN
        </p>
      </div>

      {/* Chat Button */}
      <div className="flex items-center">
        <button
          className="bg-gradient-to-r from-teal-400 to-blue-600 py-1 px-2 md:py-1.5 md:px-4 rounded text-white text-xs md:text-sm font-medium"
          onClick={() =>
            window.open(
              "https://calendly.com/shaun-cappyautomations/30min",
              "_blank"
            )
          }
        >
          Book Intro Call
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
