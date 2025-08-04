import React from "react";

const coba = () => {
  return (
    <div className="pt-24 flex justify-center flex-col items-center">
      <div className="bg-pink-600 w-40 min-h-40 flex items-center justify-center flex-col">
        <div className="bg-green-600 rounded-full w-2 p-10 animate-bounce overflow-hidden animate"></div>
      </div>
      {/* BUTTON ALERT */}
      
      <button
        onClick={() =>  alert("Tombol telah diklik!")}
        className="px-4 py-2 bg-blue-500 text-white rounded"
      >
        Klik Saya
      </button>
    </div>
  );
};

export default coba;
