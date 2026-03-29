import React from "react";

const Header = () => {
  return (
    <header className="w-full bg-white border-b border-gray-400 text-black ">
      <div className="max-w-8xl mx-auto px-25 py-3 flex items-center justify-between">
        {/* Left Side */}
        <div className="text-2xl font-bold tracking-wide">Anti Samaratin</div>

        {/* Right Side - Admin Icon Only */}
        <div>
          <img
            src="https://i.pravatar.cc/40"
            alt="admin"
            className="w-10 h-10 rounded-full border-2 border-white cursor-pointer"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
