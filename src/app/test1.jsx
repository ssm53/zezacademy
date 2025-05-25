"use client";

const StickyBanner = () => {
  return (
    <div className="w-full bg-pink-500 text-white text-center py-2 fixed top-0 left-0 z-50">
      <span className="font-medium">🔒 The Only Agency Built Exclusively For Australian Migration Law Firms</span>
    </div>
  );
};

export default StickyBanner;

// "use client";

// import { useEffect, useState } from "react";

// const messages = [
//   "🔒 The Only Agency Built Exclusively For Australian Migration Law Firms",
//   "🤝 We keep it personal. Only 3 clients at a time.",
// ];

// const StickyBanner = () => {
//   const [index, setIndex] = useState(0);
//   const [fade, setFade] = useState(true);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setFade(false); // start fading out
//       setTimeout(() => {
//         setIndex((prev) => (prev + 1) % messages.length);
//         setFade(true); // fade in new message
//       }, 500); // match the fade duration
//     }, 4000);

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="w-full bg-pink-500 text-white text-center py-2 fixed top-0 left-0 z-50">
//       <span
//         className={`font-medium inline-block transition-opacity duration-500 ${
//           fade ? "opacity-100" : "opacity-0"
//         }`}
//       >
//         {messages[index]}
//       </span>
//     </div>
//   );
// };

// export default StickyBanner;
