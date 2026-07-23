export interface Location {
  id: string;
  name: string;
  city: string;
  state: string;
  address: string;
  landmark: string;
  coordinates: { lat: number; lng: number };
  isAirport: boolean;
  isHub: boolean;
  operatingHours: string;
}

export const locations: Location[] = [
  {
    id: "loc-001",
    name: "Mumbai Airport (BOM)",
    city: "Mumbai",
    state: "Maharashtra",
    address: "Chhatrapati Shivaji Maharaj International Airport, Terminal 2, Andheri East",
    landmark: "Near T2 Arrivals",
    coordinates: { lat: 19.0896, lng: 72.8656 },
    isAirport: true,
    isHub: true,
    operatingHours: "24/7",
  },
  {
    id: "loc-002",
    name: "Mumbai - Andheri",
    city: "Mumbai",
    state: "Maharashtra",
    address: "Plot 42, MIDC, Andheri East, Mumbai 400093",
    landmark: "Near WEH Metro Station",
    coordinates: { lat: 19.1136, lng: 72.8697 },
    isAirport: false,
    isHub: true,
    operatingHours: "7:00 AM - 11:00 PM",
  },
  {
    id: "loc-003",
    name: "Delhi Airport (DEL)",
    city: "New Delhi",
    state: "Delhi",
    address: "Indira Gandhi International Airport, Terminal 3, New Delhi",
    landmark: "Near T3 Arrivals Gate 4",
    coordinates: { lat: 28.5562, lng: 77.1000 },
    isAirport: true,
    isHub: true,
    operatingHours: "24/7",
  },
  {
    id: "loc-004",
    name: "Delhi - Connaught Place",
    city: "New Delhi",
    state: "Delhi",
    address: "N Block, Connaught Place, New Delhi 110001",
    landmark: "Near Rajiv Chowk Metro Station",
    coordinates: { lat: 28.6328, lng: 77.2197 },
    isAirport: false,
    isHub: true,
    operatingHours: "8:00 AM - 10:00 PM",
  },
  {
    id: "loc-005",
    name: "Bangalore Airport (BLR)",
    city: "Bangalore",
    state: "Karnataka",
    address: "Kempegowda International Airport, Devanahalli, Bangalore",
    landmark: "Near Arrivals Terminal 1",
    coordinates: { lat: 13.1986, lng: 77.7066 },
    isAirport: true,
    isHub: true,
    operatingHours: "24/7",
  },
  {
    id: "loc-006",
    name: "Bangalore - Koramangala",
    city: "Bangalore",
    state: "Karnataka",
    address: "80 Feet Road, 4th Block, Koramangala, Bangalore 560034",
    landmark: "Near Forum Mall",
    coordinates: { lat: 12.9352, lng: 77.6245 },
    isAirport: false,
    isHub: true,
    operatingHours: "8:00 AM - 10:00 PM",
  },
  {
    id: "loc-007",
    name: "Goa Airport (GOI)",
    city: "Goa",
    state: "Goa",
    address: "Manohar International Airport, Mopa, North Goa",
    landmark: "Near Airport Exit Gate",
    coordinates: { lat: 15.7385, lng: 73.8336 },
    isAirport: true,
    isHub: true,
    operatingHours: "24/7",
  },
  {
    id: "loc-008",
    name: "Goa - Panaji",
    city: "Goa",
    state: "Goa",
    address: "18th June Road, Panaji, Goa 403001",
    landmark: "Near Panaji Church",
    coordinates: { lat: 15.4989, lng: 73.8278 },
    isAirport: false,
    isHub: false,
    operatingHours: "8:00 AM - 9:00 PM",
  },
  {
    id: "loc-009",
    name: "Pune Airport (PNQ)",
    city: "Pune",
    state: "Maharashtra",
    address: "Pune Airport, Lohegaon, Pune 411032",
    landmark: "Near Domestic Arrivals",
    coordinates: { lat: 18.5822, lng: 73.9197 },
    isAirport: true,
    isHub: true,
    operatingHours: "24/7",
  },
  {
    id: "loc-010",
    name: "Pune - Hinjewadi",
    city: "Pune",
    state: "Maharashtra",
    address: "Phase 1, Rajiv Gandhi Infotech Park, Hinjewadi, Pune 411057",
    landmark: "Near Infosys Gate",
    coordinates: { lat: 18.5912, lng: 73.7388 },
    isAirport: false,
    isHub: false,
    operatingHours: "8:00 AM - 10:00 PM",
  },
  {
    id: "loc-011",
    name: "Hyderabad Airport (HYD)",
    city: "Hyderabad",
    state: "Telangana",
    address: "Rajiv Gandhi International Airport, Shamshabad, Hyderabad",
    landmark: "Near Domestic Arrivals",
    coordinates: { lat: 17.2403, lng: 78.4294 },
    isAirport: true,
    isHub: true,
    operatingHours: "24/7",
  },
  {
    id: "loc-012",
    name: "Chennai Airport (MAA)",
    city: "Chennai",
    state: "Tamil Nadu",
    address: "Chennai International Airport, Tirusulam, Chennai",
    landmark: "Near Domestic Terminal",
    coordinates: { lat: 12.9941, lng: 80.1709 },
    isAirport: true,
    isHub: true,
    operatingHours: "24/7",
  },
];

export function getLocationsByCity(city: string): Location[] {
  return locations.filter((l) => l.city.toLowerCase() === city.toLowerCase());
}

export function getAirportLocations(): Location[] {
  return locations.filter((l) => l.isAirport);
}

export function getHubLocations(): Location[] {
  return locations.filter((l) => l.isHub);
}

export function getAllCities(): string[] {
  return [...new Set(locations.map((l) => l.city))].sort();
}
