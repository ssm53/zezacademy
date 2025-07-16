
// before accenture
"use client";

const Hero = () => {
  // Smooth Scroll Handler
  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <section className="h-[calc(100vh-64px)] bg-black text-white flex flex-col justify-center items-center text-center px-6">
      <span className="text-sm tracking-wide text-teal-400 uppercase">
        ONLY FOR AUSTRALIAN MIGRATION LAW FIRMS
      </span>
      <h1 className="text-3xl md:text-6xl font-bold mt-4 leading-snug">
        We help Aussie Migration Agencies to grow without extra effort and hiring
      </h1>
      {/* <h4 className="text-xl md:text-3xl font-bold mt-4 leading-snug">
        Get qualified leads automatically without any effort
      </h4> */}
      <p className="mt-4 text-base md:text-lg text-gray-400 max-w-md md:max-w-2xl">
         <span className="italic">using our{""}</span> <span className="text-sm tracking-wide text-teal-400 uppercase">4OZ Growth Process</span> 
      </p>
      <div className="mt-8 flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
        <button
          className="bg-gradient-to-r from-teal-400 to-blue-600 py-3 px-6 rounded text-white font-medium hover:bg-blue-600"
          onClick={() =>
            window.open(
              "https://calendly.com/shaun-cappyautomations/30min",
              "_blank"
            )
          }
        >
          Book Intro Call →
        </button>
        {/* <button
          className="bg-transparent border-2 border-white py-3 px-6 rounded text-white font-medium hover:bg-gray-700"
          onClick={() => handleScroll("other-services")}
        >
          View Other Services
        </button> */}
      </div>
    </section>
  );
};

export default Hero;




// // before accenture
// "use client";

// const Hero = () => {
//   // Smooth Scroll Handler
//   const handleScroll = (id) => {
//     const section = document.getElementById(id);
//     if (section) {
//       section.scrollIntoView({ behavior: "smooth" });
//     }
//   };
//   return (
//     <section className="h-[calc(100vh-64px)] bg-black text-white flex flex-col justify-center items-center text-center px-6">
//       <span className="text-sm tracking-wide text-teal-400 uppercase">
//         ONLY FOR AUSTRALIAN MIGRATION LAW FIRMS
//       </span>
//       <h1 className="text-3xl md:text-6xl font-bold mt-4 leading-snug">
//         We help Aussie Migration Agencies to grow without extra effort and hiring
//       </h1>
//       {/* <h4 className="text-xl md:text-3xl font-bold mt-4 leading-snug">
//         Get qualified leads automatically without any effort
//       </h4> */}
//       <p className="mt-4 text-base md:text-lg text-gray-400 max-w-md md:max-w-2xl">
//          <span className="italic">using our{""}</span> <span className="text-sm tracking-wide text-teal-400 uppercase">4OZ Growth Process</span> 
//       </p>
//       <div className="mt-8 flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
//         <button
//           className="bg-gradient-to-r from-teal-400 to-blue-600 py-3 px-6 rounded text-white font-medium hover:bg-blue-600"
//           onClick={() =>
//             window.open(
//               "https://calendly.com/shaun-cappyautomations/30min",
//               "_blank"
//             )
//           }
//         >
//           Book Intro Call →
//         </button>
//         {/* <button
//           className="bg-transparent border-2 border-white py-3 px-6 rounded text-white font-medium hover:bg-gray-700"
//           onClick={() => handleScroll("other-services")}
//         >
//           View Other Services
//         </button> */}
//       </div>
//     </section>
//   );
// };

// export default Hero;
