import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

// Optional: custom icon for Jharkhand points
const mapIcon = new L.Icon({
  iconUrl: "/src/assets/map-marker.png", // your marker icon
  iconSize: [30, 40],
  iconAnchor: [15, 40],
});

const districts = [
  { id: 1, name: "Ranchi", coords: [23.3441, 85.3096] },
  { id: 2, name: "Hazaribagh", coords: [23.9968, 85.3601] },
  { id: 3, name: "Palamu", coords: [23.8950, 84.3700] },
  { id: 4, name: "Dhanbad", coords: [23.7957, 86.4304] },
  { id: 5, name: "Jamshedpur", coords: [22.8056, 86.2029] },
];

export default function JharkhandMap() {
  return (
    <MapContainer
      center={[23.6102, 85.2799]} // center of Jharkhand
      zoom={6}
      scrollWheelZoom={false}
      className="w-full h-full rounded-xl"
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      />
      {districts.map((d) => (
        <Marker key={d.id} position={d.coords} icon={mapIcon}>
          <Popup>{d.name}</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
