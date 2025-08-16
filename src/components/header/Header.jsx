import React from "react";

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-blue-500 to-indigo-600 shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white tracking-wide">
          🌤️ Ob-havo
        </h2>

        <button className="bg-white text-blue-600 font-semibold px-4 py-2 rounded-xl shadow hover:bg-gray-100 transition">
          Aloqa
        </button>
      </div>
    </header>
  );
};

export default React.memo(Header);
