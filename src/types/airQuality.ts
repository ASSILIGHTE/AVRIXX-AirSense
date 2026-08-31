export type AQILevel = 
  | 'good' 
  | 'moderate' 
  | 'unhealthy-sensitive' 
  | 'unhealthy' 
  | 'very-unhealthy' 
  | 'hazardous';

export interface AQIStatus {
  level: AQILevel;
  label: string; // e.g. "Baik", "Sedang", "Tidak Sehat", etc.
  color: string; // Hex color for badge/chart
  bgColor: string; // Light theme bg
  darkBgColor: string; // Dark theme bg
  textColor: string;
  borderColor: string;
  description: string; // Short condition sentence e.g. "Udara saat ini dalam kondisi baik untuk aktivitas luar ruangan."
}

export interface Pollutants {
  pm2_5: number; // µg/m³
  pm10: number;  // µg/m³
  co: number;    // µg/m³ or ppm
  no2: number;   // µg/m³
  so2: number;   // µg/m³
  o3: number;    // µg/m³
}

export interface WeatherData {
  temperature: number; // °C
  humidity: number;    // %
  windSpeed: number;   // km/h
  windDirection: string; // N, NE, E, SE, S, SW, W, NW
  conditionCode: number;
  conditionText: string; // e.g. "Cerah", "Cerah Berawan", "Hujan Ringan"
  pressure: number;    // hPa
  uvIndex: number;     // 0-11+
}

export interface TrendPoint {
  time: string; // e.g. "08:00"
  aqi: number;
  pm2_5: number;
  pm10: number;
}

export interface City {
  id: string;
  name: string;
  province: string;
  region: 'Jawa' | 'Sumatera' | 'Kalimantan' | 'Sulawesi' | 'Bali & Nusa Tenggara' | 'Maluku & Papua';
  lat: number;
  lng: number;
  isCapital?: boolean;
}

export interface AirQualityData {
  city: City;
  aqi: number;
  status: AQIStatus;
  lastUpdated: string; // e.g. "31 Agt 2026, 18:30 WIB"
  pollutants: Pollutants;
  weather: WeatherData;
  trend24h: TrendPoint[];
  aqiChange24h: number; // e.g. -5 or +12
}

export interface NationalStats {
  bestCity: { name: string; aqi: number; status: string };
  worstCity: { name: string; aqi: number; status: string };
  averageAqi: number;
  totalCities: number;
  biggestChangeCity: { name: string; change: number; direction: 'up' | 'down' };
}
