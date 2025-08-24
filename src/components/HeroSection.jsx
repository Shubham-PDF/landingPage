import React from "react";
import { CheckCircleIcon } from "@heroicons/react/24/solid"; // using heroicons

const HeroSection = () => {
  const features = [
    "Weekly mentorship calls with Gunveer",
    "24/7 support system — never get stuck",
    "100% money-back guarantee — cancel anytime",
  ];

  return (
    <section className="min-h-screen flex flex-col bg-gradient-to-b from-black via-[#05001a] to-[#0a0047]">
      {/* Navbar */}
      <nav className="w-full flex justify-between items-center px-8 py-4 border-b border-white/10">
        <h1 className="text-2xl font-bold text-white">
          AI Real Estate Media Academy
        </h1>
        <button className="bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 px-4 py-2 rounded-md font-semibold shadow-lg shadow-blue-800/50 text-white transition">
          Join Now
        </button>
      </nav>

      {/* Hero Content */}
      <div className="flex-1 flex items-center justify-center px-6">
        <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div>
            <h2 className="text-5xl md:text-5xl font-extrabold leading-tight mb-6 
                           bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
              Build a Profitable AI Real Estate Media Business
            </h2>
            <p className="text-lg text-gray-300 mb-6">
              Learn how to use AI to virtually stage homes, create high-converting
              marketing content, and land realtor clients who will pay $2,000+ per month.
            </p>

            {/* Feature List */}
            <ul className="space-y-3 mb-8">
              {features.map((feature, idx) => (
                <li key={idx} className="flex items-start text-gray-200">
                  <CheckCircleIcon className="h-6 w-6 text-blue-500 mr-2 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <button className="bg-gradient-to-r from-blue-500 to-blue-700 
                               hover:from-blue-600 hover:to-blue-800 
                               px-6 py-3 rounded-md font-semibold shadow-lg 
                               shadow-blue-800/50 transition text-white">
              Join Now
            </button>
          </div>

          {/* Right Content (Video) */}
          <div className="flex justify-center">
            <video
              src="/your-video.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="rounded-xl w-full max-w-lg shadow-[0_0_30px_10px_rgba(59,130,246,0.6)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
