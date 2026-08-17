import type { DayHours } from "@/lib/utils";

export type Country = "CA" | "US";

export interface Location {
  id: string;
  chainIndex: number;
  name: string;
  city: string;
  region: string;
  country: Country;
  address: string;
  postalCode: string;
  phone: string;
  coords: { lat: number; lng: number };
  hours: DayHours[];
  services: string[];
  parking: string;
  transit: string;
  orderingPlatforms: { name: string; url: string }[];
  popularItemIds: string[];
  flagship?: boolean;
  galleryLabels: string[];
}

const standardHours: DayHours[] = [
  { day: "Monday", open: "11:00", close: "21:00" },
  { day: "Tuesday", open: "11:00", close: "21:00" },
  { day: "Wednesday", open: "11:00", close: "21:00" },
  { day: "Thursday", open: "11:00", close: "22:00" },
  { day: "Friday", open: "11:00", close: "23:00" },
  { day: "Saturday", open: "11:00", close: "23:00" },
  { day: "Sunday", open: "12:00", close: "20:00" },
];

const platforms = (city: "ca" | "us") =>
  city === "ca"
    ? [
        { name: "Uber Eats", url: "#order/uber-eats" },
        { name: "DoorDash", url: "#order/doordash" },
        { name: "SkipTheDishes", url: "#order/skip" },
      ]
    : [
        { name: "Uber Eats", url: "#order/uber-eats" },
        { name: "DoorDash", url: "#order/doordash" },
        { name: "Grubhub", url: "#order/grubhub" },
      ];

export const locations: Location[] = [
  {
    id: "toronto-eglinton",
    chainIndex: 1,
    name: "Jerk King Eglinton",
    city: "Toronto",
    region: "ON",
    country: "CA",
    address: "482 Eglinton Ave W",
    postalCode: "M5N 1A5",
    phone: "(416) 555-0142",
    coords: { lat: 43.7027, lng: -79.4115 },
    hours: standardHours,
    services: ["Dine-in", "Takeout", "Delivery", "Catering pickup"],
    parking: "Free surface lot, 12 spaces",
    transit: "2-minute walk from Eglinton West Station",
    orderingPlatforms: platforms("ca"),
    popularItemIds: ["jerk-chicken-half", "rice-and-peas", "festival"],
    flagship: true,
    galleryLabels: [
      "Eglinton - Dining room",
      "Eglinton - Grill line",
      "Eglinton - Counter",
    ],
  },
  {
    id: "scarborough-lawrence",
    chainIndex: 2,
    name: "Jerk King Scarborough",
    city: "Scarborough",
    region: "ON",
    country: "CA",
    address: "1275 Lawrence Ave E",
    postalCode: "M3A 1C7",
    phone: "(416) 555-0187",
    coords: { lat: 43.7615, lng: -79.3236 },
    hours: standardHours,
    services: ["Dine-in", "Takeout", "Delivery"],
    parking: "Shared plaza lot",
    transit: "On TTC route 54 Lawrence East",
    orderingPlatforms: platforms("ca"),
    popularItemIds: ["oxtail", "curry-goat", "roti-chicken"],
    galleryLabels: [
      "Scarborough - Dining room",
      "Scarborough - Patio",
      "Scarborough - Counter",
    ],
  },
  {
    id: "brampton-queen",
    chainIndex: 3,
    name: "Jerk King Brampton",
    city: "Brampton",
    region: "ON",
    country: "CA",
    address: "89 Queen St E",
    postalCode: "L6W 3M1",
    phone: "(905) 555-0163",
    coords: { lat: 43.6858, lng: -79.7599 },
    hours: standardHours,
    services: ["Dine-in", "Takeout", "Delivery", "Drive-thru"],
    parking: "Free surface lot, 20 spaces",
    transit: "Brampton Transit Zum stop out front",
    orderingPlatforms: platforms("ca"),
    popularItemIds: ["jerk-chicken-full", "festival", "curry-goat"],
    galleryLabels: [
      "Brampton - Drive-thru",
      "Brampton - Dining room",
      "Brampton - Grill line",
    ],
  },
  {
    id: "mississauga-dundas",
    chainIndex: 4,
    name: "Jerk King Mississauga",
    city: "Mississauga",
    region: "ON",
    country: "CA",
    address: "3340 Dundas St W",
    postalCode: "L5L 1V9",
    phone: "(905) 555-0119",
    coords: { lat: 43.6001, lng: -79.6598 },
    hours: standardHours,
    services: ["Dine-in", "Takeout", "Delivery"],
    parking: "Free surface lot",
    transit: "MiWay route 26 stops adjacent",
    orderingPlatforms: platforms("ca"),
    popularItemIds: ["jerk-chicken-half", "roti-veg", "rice-and-peas"],
    galleryLabels: [
      "Mississauga - Dining room",
      "Mississauga - Counter",
      "Mississauga - Grill line",
    ],
  },
  {
    id: "ajax-harwood",
    chainIndex: 5,
    name: "Jerk King Ajax",
    city: "Ajax",
    region: "ON",
    country: "CA",
    address: "75 Harwood Ave S",
    postalCode: "L1S 2H6",
    phone: "(905) 555-0104",
    coords: { lat: 43.8384, lng: -79.0355 },
    hours: standardHours,
    services: ["Dine-in", "Takeout", "Delivery"],
    parking: "Free surface lot, 15 spaces",
    transit: "2-minute walk from Ajax GO Station",
    orderingPlatforms: platforms("ca"),
    popularItemIds: ["oxtail", "jerk-chicken-half", "sweet-plantain"],
    galleryLabels: ["Ajax - Dining room", "Ajax - Patio", "Ajax - Counter"],
  },
  {
    id: "montreal-cote-des-neiges",
    chainIndex: 6,
    name: "Jerk King Montréal",
    city: "Montréal",
    region: "QC",
    country: "CA",
    address: "5410 Chemin de la Côte-des-Neiges",
    postalCode: "H3T 1Y8",
    phone: "(514) 555-0176",
    coords: { lat: 45.4989, lng: -73.622 },
    hours: standardHours,
    services: ["Dine-in", "Takeout", "Delivery"],
    parking: "Metered street parking",
    transit: "Near Côte-des-Neiges bus corridor",
    orderingPlatforms: platforms("ca"),
    popularItemIds: ["curry-goat", "roti-chicken", "festival"],
    galleryLabels: [
      "Montréal - Dining room",
      "Montréal - Grill line",
      "Montréal - Counter",
    ],
  },
  {
    id: "miami-nw-7th",
    chainIndex: 7,
    name: "Jerk King Miami",
    city: "Miami",
    region: "FL",
    country: "US",
    address: "6210 NW 7th Ave",
    postalCode: "33127",
    phone: "(305) 555-0198",
    coords: { lat: 25.8266, lng: -80.2103 },
    hours: standardHours,
    services: ["Dine-in", "Takeout", "Delivery"],
    parking: "Free surface lot, 18 spaces",
    transit: "MetroBus Route 9 stops out front",
    orderingPlatforms: platforms("us"),
    popularItemIds: ["jerk-chicken-full", "oxtail", "rice-and-peas"],
    galleryLabels: [
      "Miami - Dining room",
      "Miami - Patio",
      "Miami - Grill line",
    ],
  },
  {
    id: "brooklyn-flatbush",
    chainIndex: 8,
    name: "Jerk King Brooklyn",
    city: "Brooklyn",
    region: "NY",
    country: "US",
    address: "2118 Flatbush Ave",
    postalCode: "11234",
    phone: "(718) 555-0155",
    coords: { lat: 40.6182, lng: -73.9469 },
    hours: standardHours,
    services: ["Dine-in", "Takeout", "Delivery"],
    parking: "Metered street parking",
    transit: "2-minute walk from Flatbush Ave subway",
    orderingPlatforms: platforms("us"),
    popularItemIds: ["curry-goat", "jerk-chicken-half", "roti-chicken"],
    galleryLabels: [
      "Brooklyn - Dining room",
      "Brooklyn - Counter",
      "Brooklyn - Grill line",
    ],
  },
];

export const chainStats = {
  total: locations.length,
  canada: locations.filter((l) => l.country === "CA").length,
  usa: locations.filter((l) => l.country === "US").length,
};

export function getLocationById(id: string) {
  return locations.find((l) => l.id === id);
}
