import React, { useState, useEffect } from "react";
import axios from "axios";
import PlaceItem from "./PlaceItem";
import SearchInput from "./SearchInput";

export default function PlaceList() {
  const [places, setPlaces] = useState([]);
  const [search, setSearch] = useState("");

  const fetchPlaces = async (keywords = "") => {
    try {
      const res = await axios.get("http://localhost:4001/trips", {
        params: { keywords },
      });
      setPlaces(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchPlaces();
  }, []);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchPlaces(search);
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [search]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center text-sky-600 mb-6">เที่ยวไหนดี</h1>

      <div className="mb-8">
        <SearchInput value={search} onChange={setSearch} />
      </div>

      {places.length > 0 ? (
        <div className="space-y-6">
          {places.map((place) => (
            <PlaceItem key={place.eid} place={place} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">ไม่พบผลลัพธ์</p>
      )}
    </div>
  );
}
