import React from "react";

const HeroSection = () => {
  return (
    <section className="max-w-7xl mx-auto mt-4 px-4 lg:px-0">
      <div className="relative overflow-hidden rounded-2xl h-52 md:h-64 lg:h-72">
        {/* Image */}
        <img
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80"
          alt="Cricket stadium"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Dark Overlay (FIXED) */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-center px-6 md:px-10">
          <span className="text-white text-xs font-semibold uppercase tracking-widest mb-2">
            Live Cricket Scores
          </span>

          <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Every Ball.
            <br />
            Every Score.
            <br />
            Real Time.
          </h1>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
