"use client";

const Hero = () => {
  return (
    <section className="bg-[#0f0f2d] text-white pt-20 pb-10 px-6 text-center flex flex-col items-center justify-center">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-snug">
       We fill your team’s calendar with ready-to-talk skilled migration leads - on autopilot
      </h1>
      <p className="text-pink-400 text-lg mb-2">
        100% Money-Back Guarantee 
      </p>
      {/* <div className="flex items-center justify-center gap-3 mt-4">
        <img src="/avatars.png" alt="avatars" className="w-12 h-12 rounded-full" />
        <p>⭐⭐⭐⭐⭐ Trusted by 100+ Firms</p>
      </div> */}

      {/* Case Study Section */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-600 mt-10 p-6 rounded-xl w-full max-w-4xl text-white">
        <h2 className="text-2xl font-bold mb-2">
          How we will pack your calendar with sales calls
        </h2>
        <p className="mb-4">Using our growth system with zero extra hires or manual work.</p>
        <div className="grid md:grid-cols-2 gap-6">
          {/* Video Placeholder */}
          {/* <video controls className="w-full rounded-lg">
            <source src="/template-video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video> */}
          {/* <div style="position: relative; padding-bottom: 65.01809408926417%; height: 0;"><iframe src="https://www.loom.com/embed/c7852359f2b24ac8a0e2408a19e14fab?sid=9c49bf04-9b20-462a-abfb-7f81efb01950" frameBorder="0" webkitallowfullscreen mozallowfullscreen allowfullscreen style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"></iframe></div> */}
<div className="w-full max-w-6xl mx-auto align-center">
  <div className="aspect-w-16 aspect-h-9 rounded-xl overflow-hidden">
    <iframe
      src="https://www.loom.com/embed/c7852359f2b24ac8a0e2408a19e14fab?sid=9c49bf04-9b20-462a-abfb-7f81efb01950"
      frameBorder="0"
      allowFullScreen
      className="w-full h-full"
    />
  </div>
</div>
          
        </div>
      </div>

      <a href="#book" className="mt-8">
        <button className="bg-pink-500 px-6 py-3 rounded-lg text-lg font-semibold">
          See If My Firm Qualifies
        </button>
      </a>
    </section>
  );
};

export default Hero;
