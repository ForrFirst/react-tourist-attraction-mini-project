import React from "react";

export default function PlaceItem({ place }) {
  const { title, description, photos, url, tags } = place;

  const Description =
    description.length > 100 ? description.slice(0, 100) + "..." : description;

  return (
    <div className="flex flex-col md:flex-row gap-5 pb-5">

      <div className="md:w-1/4 w-full">
        <img
          src={photos[0]}
          alt={title}
          className="w-full h-49 object-cover rounded-3xl"
        />
      </div>

      <div className="relative flex-1 flex-col justify-between">

        <div>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg font-semibold block hover:underline"
          >
            {title}
          </a>

          <p className="text-gray-700 text-sm">{Description}</p>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block  text-sm text-sky-600 underline"
          >
            อ่านต่อ
          </a>
          <p className="text-sm text-gray-500 mb-2 ">หมวด: {tags.join(" ")}</p>

      
          <div className="flex gap-5 mt-2">
            {photos.slice(1, 4).map((photo, index) => (
              <img
                key={index}
                src={photo}
                alt={`${title}-${index}`}
                className="w-1/7 h-20 object-cover rounded-md"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
