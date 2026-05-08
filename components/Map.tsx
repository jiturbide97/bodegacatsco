"use client";

import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import L from "leaflet";
import type { Location } from "@/lib/locations";
import { useProfileStore, hasStamp } from "@/lib/store";
import { useEffect, useState } from "react";

// Fix default marker icons (Leaflet's default icons break in bundlers).
// Use the CDN-hosted versions so we don't need to bundle them.
const defaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const collectedIcon = L.divIcon({
  className: "",
  iconSize: [38, 38],
  iconAnchor: [19, 38],
  html: `
    <div style="
      width: 38px; height: 38px;
      background: #f4a261;
      border: 2.5px solid #1d1b1a;
      border-radius: 50% 50% 50% 4px;
      transform: rotate(-45deg);
      box-shadow: 2px 2px 0 0 #1d1b1a;
      display: flex; align-items: center; justify-content: center;
    ">
      <span style="transform: rotate(45deg); font-size: 18px;">✓</span>
    </div>
  `,
});

type Props = {
  locations: Location[];
};

const NYC_CENTER: [number, number] = [40.7589, -73.9651];

export default function Map({ locations }: Props) {
  const stamps = useProfileStore((s) => s.stamps);
  const collectStamp = useProfileStore((s) => s.collectStamp);
  const removeStamp = useProfileStore((s) => s.removeStamp);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <MapContainer
      center={NYC_CENTER}
      zoom={11}
      scrollWheelZoom
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {locations.map((loc) => {
        const collected = mounted && hasStamp(stamps, loc.id);
        return (
          <Marker
            key={loc.id}
            position={[loc.lat, loc.lng]}
            icon={collected ? collectedIcon : defaultIcon}
          >
            <Popup>
              <div style={{ minWidth: 200 }}>
                <strong style={{ fontSize: 15 }}>{loc.name}</strong>
                <div style={{ fontSize: 12, opacity: 0.7, marginTop: 2 }}>
                  {loc.address}
                </div>
                {loc.catName && (
                  <div style={{ marginTop: 6, fontSize: 13 }}>
                    🐾 Cat on duty: <strong>{loc.catName}</strong>
                  </div>
                )}
                {loc.description && (
                  <p style={{ margin: "8px 0 6px", fontSize: 13 }}>
                    {loc.description}
                  </p>
                )}
                <div style={{ marginTop: 10 }}>
                  {collected ? (
                    <button
                      onClick={() => removeStamp(loc.id)}
                      style={btnStyle("#fdf6e3")}
                    >
                      Remove stamp
                    </button>
                  ) : (
                    <button
                      onClick={() => collectStamp(loc.id)}
                      style={btnStyle("#f4a261")}
                    >
                      Collect stamp {loc.stampDesign}
                    </button>
                  )}
                </div>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}

function btnStyle(bg: string): React.CSSProperties {
  return {
    background: bg,
    border: "2px solid #1d1b1a",
    borderRadius: 999,
    padding: "5px 12px",
    fontWeight: 600,
    cursor: "pointer",
    fontSize: 13,
  };
}
