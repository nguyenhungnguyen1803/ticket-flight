export interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
}

export interface Airline {
  code: string;
  name: string;
  logo: string;
  color: string;
}

export interface Flight {
  id: string;
  airline: Airline;
  flightNumber: string;
  departure: Airport;
  arrival: Airport;
  departureTime: string;
  arrivalTime: string;
  date: string;
  price: {
    economy: number;
    business: number;
    firstClass: number;
  };
  seats: {
    economy: number;
    business: number;
    firstClass: number;
  };
  aircraft: string;
  stops: number;
}

export const AIRPORTS: Airport[] = [
  { code: "HAN", name: "Nội Bài", city: "Hà Nội", country: "Việt Nam" },
  { code: "SGN", name: "Tân Sơn Nhất", city: "Hồ Chí Minh", country: "Việt Nam" },
  { code: "DAD", name: "Đà Nẵng", city: "Đà Nẵng", country: "Việt Nam" },
  { code: "CXR", name: "Cam Ranh", city: "Nha Trang", country: "Việt Nam" },
  { code: "PQC", name: "Phú Quốc", city: "Phú Quốc", country: "Việt Nam" },
  { code: "HUI", name: "Phú Bài", city: "Huế", country: "Việt Nam" },
  { code: "VII", name: "Vinh", city: "Vinh", country: "Việt Nam" },
  { code: "DLI", name: "Liên Khương", city: "Đà Lạt", country: "Việt Nam" },
  { code: "BKK", name: "Suvarnabhumi", city: "Bangkok", country: "Thái Lan" },
  { code: "SIN", name: "Changi", city: "Singapore", country: "Singapore" },
  { code: "HKG", name: "Chek Lap Kok", city: "Hong Kong", country: "Hong Kong" },
  { code: "ICN", name: "Incheon", city: "Seoul", country: "Hàn Quốc" },
  { code: "NRT", name: "Narita", city: "Tokyo", country: "Nhật Bản" },
];

export const AIRLINES: Airline[] = [
  { code: "VN", name: "Vietnam Airlines", logo: "VN", color: "#0066CC" },
  { code: "VJ", name: "VietJet Air", logo: "VJ", color: "#E30A17" },
  { code: "QH", name: "Bamboo Airways", logo: "QH", color: "#009A44" },
  { code: "BL", name: "Pacific Airlines", logo: "BL", color: "#FF6B00" },
  { code: "TH", name: "VASCO", logo: "TH", color: "#8B0000" },
];

const today = new Date();
const fmt = (d: Date) => d.toISOString().slice(0, 10);
const addDays = (d: Date, n: number) => { const r = new Date(d); r.setDate(r.getDate() + n); return r; };

export const MOCK_FLIGHTS: Flight[] = [
  {
    id: "VN201",
    airline: AIRLINES[0],
    flightNumber: "VN201",
    departure: AIRPORTS[0],
    arrival: AIRPORTS[1],
    departureTime: "06:00",
    arrivalTime: "08:05",
    date: fmt(today),
    price: { economy: 1250000, business: 3800000, firstClass: 7500000 },
    seats: { economy: 42, business: 8, firstClass: 4 },
    aircraft: "Airbus A321",
    stops: 0,
  },
  {
    id: "VJ301",
    airline: AIRLINES[1],
    flightNumber: "VJ301",
    departure: AIRPORTS[0],
    arrival: AIRPORTS[1],
    departureTime: "07:30",
    arrivalTime: "09:40",
    date: fmt(today),
    price: { economy: 890000, business: 2500000, firstClass: 0 },
    seats: { economy: 120, business: 12, firstClass: 0 },
    aircraft: "Airbus A320",
    stops: 0,
  },
  {
    id: "QH501",
    airline: AIRLINES[2],
    flightNumber: "QH501",
    departure: AIRPORTS[0],
    arrival: AIRPORTS[1],
    departureTime: "09:00",
    arrivalTime: "11:10",
    date: fmt(today),
    price: { economy: 1050000, business: 3200000, firstClass: 0 },
    seats: { economy: 68, business: 16, firstClass: 0 },
    aircraft: "Boeing 787",
    stops: 0,
  },
  {
    id: "VN203",
    airline: AIRLINES[0],
    flightNumber: "VN203",
    departure: AIRPORTS[0],
    arrival: AIRPORTS[1],
    departureTime: "12:00",
    arrivalTime: "14:05",
    date: fmt(today),
    price: { economy: 1380000, business: 4100000, firstClass: 8200000 },
    seats: { economy: 15, business: 5, firstClass: 2 },
    aircraft: "Boeing 787-9",
    stops: 0,
  },
  {
    id: "VJ303",
    airline: AIRLINES[1],
    flightNumber: "VJ303",
    departure: AIRPORTS[0],
    arrival: AIRPORTS[1],
    departureTime: "15:45",
    arrivalTime: "17:55",
    date: fmt(today),
    price: { economy: 750000, business: 2200000, firstClass: 0 },
    seats: { economy: 85, business: 8, firstClass: 0 },
    aircraft: "Airbus A321",
    stops: 0,
  },
  {
    id: "VN205",
    airline: AIRLINES[0],
    flightNumber: "VN205",
    departure: AIRPORTS[0],
    arrival: AIRPORTS[1],
    departureTime: "19:00",
    arrivalTime: "21:10",
    date: fmt(today),
    price: { economy: 1180000, business: 3500000, firstClass: 7000000 },
    seats: { economy: 55, business: 10, firstClass: 4 },
    aircraft: "Airbus A350",
    stops: 0,
  },
  // HCM -> HAN
  {
    id: "VN202",
    airline: AIRLINES[0],
    flightNumber: "VN202",
    departure: AIRPORTS[1],
    arrival: AIRPORTS[0],
    departureTime: "07:00",
    arrivalTime: "09:05",
    date: fmt(today),
    price: { economy: 1320000, business: 3900000, firstClass: 7800000 },
    seats: { economy: 38, business: 6, firstClass: 3 },
    aircraft: "Airbus A321",
    stops: 0,
  },
  {
    id: "VJ302",
    airline: AIRLINES[1],
    flightNumber: "VJ302",
    departure: AIRPORTS[1],
    arrival: AIRPORTS[0],
    departureTime: "10:15",
    arrivalTime: "12:25",
    date: fmt(today),
    price: { economy: 820000, business: 2400000, firstClass: 0 },
    seats: { economy: 98, business: 14, firstClass: 0 },
    aircraft: "Airbus A320",
    stops: 0,
  },
  // HAN -> DAD
  {
    id: "VN561",
    airline: AIRLINES[0],
    flightNumber: "VN561",
    departure: AIRPORTS[0],
    arrival: AIRPORTS[2],
    departureTime: "08:00",
    arrivalTime: "09:30",
    date: fmt(today),
    price: { economy: 980000, business: 2800000, firstClass: 0 },
    seats: { economy: 62, business: 10, firstClass: 0 },
    aircraft: "Airbus A321",
    stops: 0,
  },
  {
    id: "VJ461",
    airline: AIRLINES[1],
    flightNumber: "VJ461",
    departure: AIRPORTS[0],
    arrival: AIRPORTS[2],
    departureTime: "14:00",
    arrivalTime: "15:35",
    date: fmt(today),
    price: { economy: 690000, business: 1900000, firstClass: 0 },
    seats: { economy: 110, business: 0, firstClass: 0 },
    aircraft: "Airbus A320",
    stops: 0,
  },
  // Tomorrow flights
  {
    id: "VN201T",
    airline: AIRLINES[0],
    flightNumber: "VN201",
    departure: AIRPORTS[0],
    arrival: AIRPORTS[1],
    departureTime: "06:00",
    arrivalTime: "08:05",
    date: fmt(addDays(today, 1)),
    price: { economy: 1350000, business: 4000000, firstClass: 7800000 },
    seats: { economy: 55, business: 12, firstClass: 6 },
    aircraft: "Boeing 787",
    stops: 0,
  },
  {
    id: "VJ301T",
    airline: AIRLINES[1],
    flightNumber: "VJ301",
    departure: AIRPORTS[0],
    arrival: AIRPORTS[1],
    departureTime: "09:45",
    arrivalTime: "11:55",
    date: fmt(addDays(today, 1)),
    price: { economy: 920000, business: 2600000, firstClass: 0 },
    seats: { economy: 140, business: 18, firstClass: 0 },
    aircraft: "Airbus A321",
    stops: 0,
  },
];

export const POPULAR_ROUTES = [
  { from: AIRPORTS[0], to: AIRPORTS[1], price: 750000, image: "hcm" },
  { from: AIRPORTS[0], to: AIRPORTS[2], price: 690000, image: "danang" },
  { from: AIRPORTS[1], to: AIRPORTS[4], price: 580000, image: "phuquoc" },
  { from: AIRPORTS[0], to: AIRPORTS[3], price: 850000, image: "nhatrang" },
  { from: AIRPORTS[1], to: AIRPORTS[7], price: 620000, image: "dalat" },
  { from: AIRPORTS[0], to: AIRPORTS[9], price: 2800000, image: "singapore" },
];
