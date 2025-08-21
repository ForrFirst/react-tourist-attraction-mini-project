import React from "react";

export default function PlaceItem({ place }) {
  const { title, description, photos, url, tags } = place;

  const shortDescription =
    description.length > 100 ? description.slice(0, 100) + "..." : description;

  return (
    <div className="flex flex-col md:flex-row gap-4 border-b pb-6">
      <div className="md:w-1/3 w-full">
        <img
          src={photos[0]}
          alt={title}
          className="w-full h-40 object-cover rounded-md"
        />
      </div>

      <div className="flex-1 relative">
        
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-lg font-semibold text-sky-600 hover:underline block mb-1"
        >
          {title}
        </a>

        <p className="text-gray-700 text-sm mb-2">{shortDescription}</p>

        <p className="text-sm text-gray-500 mb-2">หมวด: {tags.join(", ")}</p>

        <div className="flex gap-2 mt-2">
          {photos.slice(1, 4).map((photo, index) => (
            <img
              key={index}
              src={photo}
              alt={`${title}-${index}`}
              className="w-1/3 h-20 object-cover rounded-md"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
