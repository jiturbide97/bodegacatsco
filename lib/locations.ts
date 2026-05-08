// Placeholder locations. Replace with real bodegas (name, address, lat, lng,
// optional photoUrl, catName, description, stampDesign).
//
// `stampDesign` is a short label/emoji for now — once real stamp art exists
// per location, swap this for an image path under /public/stamps/.

export type Location = {
  id: string;
  name: string;
  address: string;
  borough: "Manhattan" | "Brooklyn" | "Queens" | "Bronx" | "Staten Island";
  lat: number;
  lng: number;
  catName?: string;
  description?: string;
  stampDesign: string;
};

export const locations: Location[] = [
  {
    id: "lower-east-bodega",
    name: "Placeholder LES Bodega",
    address: "Lower East Side, Manhattan",
    borough: "Manhattan",
    lat: 40.7185,
    lng: -73.9857,
    catName: "Pickles",
    description: "Replace me — a placeholder for a Lower East Side spot.",
    stampDesign: "🥪",
  },
  {
    id: "harlem-bodega",
    name: "Placeholder Harlem Bodega",
    address: "Harlem, Manhattan",
    borough: "Manhattan",
    lat: 40.8116,
    lng: -73.9465,
    catName: "Mango",
    description: "Replace me — placeholder for a Harlem stop.",
    stampDesign: "☕",
  },
  {
    id: "williamsburg-bodega",
    name: "Placeholder Williamsburg Bodega",
    address: "Williamsburg, Brooklyn",
    borough: "Brooklyn",
    lat: 40.7081,
    lng: -73.9571,
    catName: "Domino",
    description: "Replace me — placeholder Williamsburg location.",
    stampDesign: "🍌",
  },
  {
    id: "bedstuy-bodega",
    name: "Placeholder Bed-Stuy Bodega",
    address: "Bed-Stuy, Brooklyn",
    borough: "Brooklyn",
    lat: 40.6872,
    lng: -73.9418,
    catName: "Biggie",
    description: "Replace me — placeholder Bed-Stuy location.",
    stampDesign: "🐟",
  },
  {
    id: "astoria-bodega",
    name: "Placeholder Astoria Bodega",
    address: "Astoria, Queens",
    borough: "Queens",
    lat: 40.7644,
    lng: -73.9235,
    catName: "Olive",
    description: "Replace me — placeholder Astoria location.",
    stampDesign: "🥯",
  },
  {
    id: "fordham-bodega",
    name: "Placeholder Fordham Bodega",
    address: "Fordham, Bronx",
    borough: "Bronx",
    lat: 40.8615,
    lng: -73.8918,
    catName: "Tigre",
    description: "Replace me — placeholder Fordham location.",
    stampDesign: "🌶️",
  },
  {
    id: "washington-heights-bodega",
    name: "Placeholder Washington Heights Bodega",
    address: "Washington Heights, Manhattan",
    borough: "Manhattan",
    lat: 40.8417,
    lng: -73.9393,
    catName: "Café",
    description: "Replace me — placeholder Washington Heights stop.",
    stampDesign: "☕",
  },
  {
    id: "jackson-heights-bodega",
    name: "Placeholder Jackson Heights Bodega",
    address: "Jackson Heights, Queens",
    borough: "Queens",
    lat: 40.7557,
    lng: -73.8831,
    catName: "Mochi",
    description: "Replace me — placeholder Jackson Heights location.",
    stampDesign: "🥟",
  },
  {
    id: "st-george-bodega",
    name: "Placeholder St. George Bodega",
    address: "St. George, Staten Island",
    borough: "Staten Island",
    lat: 40.6437,
    lng: -74.0762,
    catName: "Ferry",
    description: "Replace me — placeholder Staten Island location.",
    stampDesign: "🌊",
  },
];

export function getLocation(id: string): Location | undefined {
  return locations.find((l) => l.id === id);
}
