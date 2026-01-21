import React from "react";

const TropicalDecorations: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
      {/* Top Left Leaf */}
      <div className="absolute -top-10 -left-10 w-64 h-64 text-green-400 opacity-20 animate-sway">
        <svg viewBox="0 0 200 200" fill="currentColor">
          <path d="M100,20 C120,60 180,80 180,120 C180,160 140,180 100,180 C60,180 20,160 20,120 C20,80 80,60 100,20" />
        </svg>
      </div>

      {/* Bottom Right Palm */}
      <div
        className="absolute -bottom-20 -right-20 w-96 h-96 text-cyan-300 opacity-15 animate-float"
        style={{ animationDelay: "-2s" }}
      >
        <svg viewBox="0 0 200 200" fill="currentColor">
          <path d="M40,180 Q100,100 160,180 T100,40 T40,180" />
        </svg>
      </div>

      {/* Floating Flowers */}
      <div className="absolute top-1/4 right-10 w-12 h-12 text-pink-400 opacity-40 animate-float">
        <span className="text-4xl">🌺</span>
      </div>
      <div
        className="absolute bottom-1/4 left-10 w-12 h-12 text-amber-400 opacity-40 animate-float"
        style={{ animationDelay: "-3s" }}
      >
        <span className="text-4xl">🌼</span>
      </div>

      {/* Sun Flare */}
      <div className="absolute -top-20 right-0 w-[500px] h-[500px] bg-gradient-radial from-amber-200/20 to-transparent rounded-full blur-3xl pointer-events-none"></div>
    </div>
  );
};

export default TropicalDecorations;
