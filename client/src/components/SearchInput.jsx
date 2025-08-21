import React from "react";

export default function SearchInput({ value, onChange }) {
  return (
    <div>
      <input
        type="text"
        placeholder="หาที่เที่ยวแล้วไปกัน..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="block mx-auto max-w-4xl w-full border-b border-gray-300 focus:outline-none text-center text-lg py-2"      />
    </div>
  );
}
