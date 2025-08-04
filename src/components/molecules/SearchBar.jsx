import React from "react";

const SearchBar = ({ searchQuery, onSearch }) => {
  return (
    <div className="border border-gray-300 rounded-lg px-4 py-1 w-full">
      <input
        type="text"
        placeholder="Siswa Siapa yang ingin anda cari?"
        value={searchQuery}
        onChange={onSearch}
        className="rounded-lg px-4 py-1 w-full outline-none text-sm"
      />
    </div>
  );
};

export default SearchBar;