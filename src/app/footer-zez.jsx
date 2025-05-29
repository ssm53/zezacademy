// const Footer = () => {
//   return (
//     <footer className="bg-[#0f0f2d] text-white py-10 px-6 text-sm text-center">
//       <div className="max-w-4xl mx-auto space-y-4">
//         <p className="opacity-80">
//           © {new Date().getFullYear()} Zez Consulting. All rights reserved.
//         </p>
//         <p className="opacity-70">
//           All results mentioned are not guaranteed. We only work with clients we believe we can help. 
//           Our 100% money-back guarantee applies if no qualified leads are delivered within 30 days, 
//           as agreed upon in writing. Full terms and conditions available upon request.
//         </p>
//       </div>
//     </footer>
//   );
// };

// export default Footer;

// Footer.jsx
const Footer = () => {
  return (
    <footer className="bg-[#050a30] text-white py-10 px-6 text-sm text-center">
      <div className="max-w-4xl mx-auto space-y-4">
        <p className="opacity-80">
          © {new Date().getFullYear()} Zez Consulting. All rights reserved.
        </p>
        {/* <p className="opacity-70">
          All results mentioned are not guaranteed. We only work with clients we believe we can help. 
          Our 100% money-back guarantee applies if no qualified leads are delivered within 30 days, 
          as agreed upon in writing. Full terms and conditions available upon request.
        </p> */}
      </div>
    </footer>
  );
};

export default Footer;
