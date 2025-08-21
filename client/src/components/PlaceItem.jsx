import React from "react";

export default function PlaceItem({ place }) {
  const { title, description, photos, url, tags } = place;

  const shortDescription =
    description.length > 100 ? description.slice(0, 100) + "..." : description;

  return (
    <div className="border rounded-md shadow-md overflow-hidden mb-6">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="block text-2xl font-semibold text-blue-600 hover:underline p-4"
      >
        {title}
      </a>

      <p className="px-4 text-gray-700">{shortDescription}</p>

      {photos[0] && (
        <img
          src={photos[0]}
          alt={title}
          className="w-full h-64 object-cover mt-2"
        />
      )}

      <div className="flex gap-2 p-4">
        {photos.slice(1, 4).map((photo, index) => (
          <img
            key={index}
            src={photo}
            alt={`${title}-${index}`}
            className="w-1/3 h-24 object-cover rounded-md"
          />
        ))}
      </div>

      <p className="px-4 text-sm text-gray-500 mb-2">
        หมวดหมู่: {tags.join(", ")}
      </p>

      <div className="px-4 pb-4">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          อ่านต่อ
        </a>
      </div>
    </div>
  );
}
