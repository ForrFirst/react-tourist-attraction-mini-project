import axios from "axios";
import { useState, useEffect } from "react";

export default function PlaceList() {
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    async function getPlaces() {
      try {
        const result = await axios.get("http://localhost:4001/trips", {
          params: { keywords: 1 },
        });

        console.log(result.data);

        const tripsArray = result.data.trips || []; 
        setPlaces(tripsArray);
      } catch (error) {
        alert(error);
      }
    }

    getPlaces();
  }, []);

  return (
    <div>
      <h1>เที่ยวไหนดี</h1>
      <ul>
        {places.map((place) => (
          <li key={place.eid}>
            <h2>{place.title}</h2>
            <p>{place.description.substring(0, 100)}...</p>
            <a href={place.url} target="_blank">ดูรายละเอียด</a>
            <div style={{ display: "flex", gap: "10px", marginTop: "5px" }}>
              {place.photos.map((photo, index) => (
                <img key={index} src={photo} alt={place.title} width={100} />
              ))}
            </div>
            <p>Tags: {place.tags.join(", ")}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
