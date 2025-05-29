"use client";

import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="w-full bg-[#0f0f2d] text-white py-4 mt-[40px] z-40 relative">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4">
        <div className="text-2xl font-bold flex items-center gap-2">
          <div className="bg-white rounded-full w-8 h-8 flex items-center justify-center text-black font-bold">↑</div>
          <span className="text-white">Zez Consulting</span>
        </div>
        <div className="space-x-6 text-sm uppercase tracking-wide">
          {/* <Link href="#results">Results</Link>
          <Link href="#masterclass">Free Masterclass</Link>
          <Link href="#pricing">Pricing Plans</Link> */}
        </div>
        <Link href="#book">
          <button className="bg-pink-500 text-white px-4 py-2 rounded-lg font-medium">Start Free Trial</button>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;

// // Navbar.jsx
// "use client";

// import Link from "next/link";

// const Navbar = () => {
//   return (
//     <nav className="w-full bg-[#050a30] text-white py-4 mt-[40px] z-40 relative">
//       <div className="max-w-6xl mx-auto flex items-center justify-between px-4">
//         <div className="text-2xl font-bold flex items-center gap-2">
//           <div className="bg-white rounded-full w-8 h-8 flex items-center justify-center text-black font-bold">↑</div>
//           <span className="text-white">Zez Consulting</span>
//         </div>
//         <Link href="#book">
//           <button className="bg-[#0000ff] hover:bg-[#000c66] text-white px-4 py-2 rounded-lg font-medium">Book A Call</button>
//         </Link>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;