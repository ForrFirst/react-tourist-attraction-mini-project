import React from "react";

export default function SearchInput({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="หาที่เที่ยว..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-400"
    />
  );
}

