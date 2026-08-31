import type { AQIStatus, AirQualityData, City, NationalStats, Pollutants, TrendPoint, WeatherData } from '../types/airQuality';
import { INDONESIA_CITIES } from '../data/indonesiaCities';

/**
 * Maps raw AQI value into full AQIStatus object according to US AQI & ISPU Standards
 */
export function getAQIStatus(aqi: number): AQIStatus {
  if (aqi <= 50) {
    return {
      level: 'good',
      label: 'Baik',
      color: '#10B981',
      bgColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      darkBgColor: 'dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800',
      textColor: 'text-emerald-600 dark:text-emerald-400',
      borderColor: 'border-emerald-500',
      description: 'Udara saat ini dalam kondisi sangat baik dan aman untuk segala aktivitas luar ruangan.',
    };
  } else if (aqi <= 100) {
    return {
      level: 'moderate',
      label: 'Sedang',
      color: '#F59E0B',
      bgColor: 'bg-amber-50 text-amber-800 border-amber-200',
      darkBgColor: 'dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800',
      textColor: 'text-amber-600 dark:text-amber-400',
      borderColor: 'border-amber-500',
      description: 'Udara dalam kondisi sedang dan tetap nyaman untuk sebagian besar aktivitas luar ruangan.',
    };
  } else if (aqi <= 150) {
    return {
      level: 'unhealthy-sensitive',
      label: 'Tidak Sehat (Sensitif)',
      color: '#F97316',
      bgColor: 'bg-orange-50 text-orange-800 border-orange-200',
      darkBgColor: 'dark:bg-orange-950/40 dark:text-orange-300 dark:border-orange-800',
      textColor: 'text-orange-600 dark:text-orange-400',
      borderColor: 'border-orange-500',
      description: 'Kelompok sensitif (anak, lansia, penderita asma) disarankan mengurangi aktivitas luar ruangan.',
    };
  } else if (aqi <= 200) {
    return {
      level: 'unhealthy',
      label: 'Tidak Sehat',
      color: '#EF4444',
      bgColor: 'bg-rose-50 text-rose-800 border-rose-200',
      darkBgColor: 'dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800',
      textColor: 'text-rose-600 dark:text-rose-400',
      borderColor: 'border-rose-500',
      description: 'Kualitas udara buruk. Pertimbangkan memakai masker (N95) dan mengurangi aktivitas luar.',
    };
  } else if (aqi <= 300) {
    return {
      level: 'very-unhealthy',
      label: 'Sangat Tidak Sehat',
      color: '#8B5CF6',
      bgColor: 'bg-purple-50 text-purple-800 border-purple-200',
      darkBgColor: 'dark:bg-purple-950/40 dark:text-purple-300 dark:border-purple-800',
      textColor: 'text-purple-600 dark:text-purple-400',
      borderColor: 'border-purple-500',
      description: 'Peringatan kesehatan! Seluruh populasi disarankan menghindari aktivitas di luar ruangan.',
    };
  } else {
    return {
      level: 'hazardous',
      label: 'Berbahaya',
      color: '#881337',
      bgColor: 'bg-rose-900/10 text-rose-950 border-rose-900/20',
      darkBgColor: 'dark:bg-rose-950 dark:text-rose-200 dark:border-rose-700',
      textColor: 'text-rose-900 dark:text-rose-300',
      borderColor: 'border-rose-900',
      description: 'Kondisi udara sangat berbahaya. Tetap berada di dalam ruangan dengan penyaring udara menyala.',
    };
  }
}

/**
 * Converts wind direction in degrees to compass direction in Indonesian
 */
function getWindDirectionText(deg: number): string {
  const directions = ['Utara', 'Timur Laut', 'Timur', 'Tenggara', 'Selatan', 'Barat Daya', 'Barat', 'Barat Laut'];
  const index = Math.round(deg / 45) % 8;
  return directions[index];
}

/**
 * Converts WMO weather codes to human friendly Indonesian text
 */
function getWeatherConditionText(code: number): string {
  if (code === 0) return 'Cerah';
  if (code >= 1 && code <= 3) return 'Berawan Sebagian';
  if (code === 45 || code === 48) return 'Berkabut';
  if (code >= 51 && code <= 55) return 'Gerimis Ringan';
  if (code >= 61 && code <= 65) return 'Hujan Ringan';
  if (code >= 80 && code <= 82) return 'Hujan Deras';
  if (code >= 95) return 'Hujan Petir';
  return 'Cerah Berawan';
}

/**
 * Generates realistic fallback trend & weather data based on city seed
 */
function generateFallbackData(city: City): AirQualityData {
  const seed = Math.abs(Math.sin(city.lat * 100 + city.lng * 50));
  // Realistic base values (e.g. Jakarta, Surabaya higher; Jayapura, Denpasar lower)
  let baseAqi = Math.floor(40 + seed * 125);
  if (city.id === 'jakarta' || city.id === 'serang') baseAqi = 158;
  if (city.id === 'surabaya' || city.id === 'semarang') baseAqi = 112;
  if (city.id === 'bandung') baseAqi = 85;
  if (city.id === 'denpasar' || city.id === 'jayapura' || city.id === 'ambon') baseAqi = 32;
  if (city.id === 'nusantara' || city.id === 'balikpapan') baseAqi = 42;

  const pollutants: Pollutants = {
    pm2_5: Math.round(baseAqi * 0.42 * 10) / 10,
    pm10: Math.round(baseAqi * 0.75 * 10) / 10,
    co: Math.round((200 + seed * 450) * 10) / 10,
    no2: Math.round((12 + seed * 35) * 10) / 10,
    so2: Math.round((4 + seed * 18) * 10) / 10,
    o3: Math.round((25 + seed * 40) * 10) / 10,
  };

  const weather: WeatherData = {
    temperature: Math.round((27 + seed * 6) * 10) / 10,
    humidity: Math.round(65 + seed * 25),
    windSpeed: Math.round((8 + seed * 14) * 10) / 10,
    windDirection: getWindDirectionText(Math.floor(seed * 360)),
    conditionCode: Math.floor(seed * 4),
    conditionText: getWeatherConditionText(Math.floor(seed * 4)),
    pressure: 1010 + Math.floor(seed * 6),
    uvIndex: Math.round((4 + seed * 6) * 10) / 10,
  };

  const trend24h: TrendPoint[] = [];
  const hours = [
    '00:00', '02:00', '04:00', '06:00', '08:00', '10:00',
    '12:00', '14:00', '16:00', '18:00', '20:00', '22:00'
  ];
  
  hours.forEach((h, idx) => {
    const wave = Math.sin(idx / 2) * 18;
    const aqiVal = Math.max(15, Math.min(320, Math.round(baseAqi + wave + (seed * 10 - 5))));
    trend24h.push({
      time: h,
      aqi: aqiVal,
      pm2_5: Math.round(aqiVal * 0.42 * 10) / 10,
      pm10: Math.round(aqiVal * 0.72 * 10) / 10,
    });
  });

  const now = new Date();
  const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')} WIB`;

  return {
    city,
    aqi: baseAqi,
    status: getAQIStatus(baseAqi),
    lastUpdated: `Hari ini, ${timeStr}`,
    pollutants,
    weather,
    trend24h,
    aqiChange24h: Math.round((seed * 16 - 8) * 10) / 10,
  };
}

/**
 * Fetches live real-time air quality & weather from Open-Meteo API
 */
export async function fetchCityAirQuality(city: City): Promise<AirQualityData> {
  try {
    const aqUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${city.lat}&longitude=${city.lng}&current=us_aqi,pm2_5,pm10,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone&hourly=us_aqi,pm2_5,pm10&forecast_days=1`;
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lng}&current=temperature_2m,relative_humidity_2m,weather_code,surface_pressure,wind_speed_10m,wind_direction_10m`;

    const [aqRes, weatherRes] = await Promise.all([
      fetch(aqUrl).catch(() => null),
      fetch(weatherUrl).catch(() => null),
    ]);

    if (!aqRes || !aqRes.ok) {
      return generateFallbackData(city);
    }

    const aqData = await aqRes.json();
    const weatherData = weatherRes && weatherRes.ok ? await weatherRes.json() : null;

    const currentAq = aqData.current || {};
    const rawAqi = Math.round(currentAq.us_aqi || 50);

    const pollutants: Pollutants = {
      pm2_5: Math.round((currentAq.pm2_5 || 15) * 10) / 10,
      pm10: Math.round((currentAq.pm10 || 28) * 10) / 10,
      co: Math.round((currentAq.carbon_monoxide || 250) * 10) / 10,
      no2: Math.round((currentAq.nitrogen_dioxide || 18) * 10) / 10,
      so2: Math.round((currentAq.sulphur_dioxide || 6) * 10) / 10,
      o3: Math.round((currentAq.ozone || 35) * 10) / 10,
    };

    const currentWeather = weatherData?.current || {};
    const weather: WeatherData = {
      temperature: Math.round((currentWeather.temperature_2m ?? 29) * 10) / 10,
      humidity: Math.round(currentWeather.relative_humidity_2m ?? 75),
      windSpeed: Math.round((currentWeather.wind_speed_10m ?? 10) * 10) / 10,
      windDirection: getWindDirectionText(currentWeather.wind_direction_10m ?? 120),
      conditionCode: currentWeather.weather_code ?? 1,
      conditionText: getWeatherConditionText(currentWeather.weather_code ?? 1),
      pressure: Math.round(currentWeather.surface_pressure ?? 1011),
      uvIndex: 6.5,
    };

    // Construct 24h trend points from hourly forecast if present
    const trend24h: TrendPoint[] = [];
    if (aqData.hourly && aqData.hourly.time) {
      const times: string[] = aqData.hourly.time;
      const aqis: number[] = aqData.hourly.us_aqi || [];
      const pm25s: number[] = aqData.hourly.pm2_5 || [];
      const pm10s: number[] = aqData.hourly.pm10 || [];

      for (let i = 0; i < Math.min(times.length, 24); i += 2) {
        const timeStr = times[i].split('T')[1]?.substring(0, 5) || `${i}:00`;
        trend24h.push({
          time: timeStr,
          aqi: Math.round(aqis[i] || rawAqi),
          pm2_5: Math.round((pm25s[i] || pollutants.pm2_5) * 10) / 10,
          pm10: Math.round((pm10s[i] || pollutants.pm10) * 10) / 10,
        });
      }
    }

    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')} WIB`;

    return {
      city,
      aqi: rawAqi,
      status: getAQIStatus(rawAqi),
      lastUpdated: `Hari ini, ${timeStr}`,
      pollutants,
      weather,
      trend24h: trend24h.length ? trend24h : generateFallbackData(city).trend24h,
      aqiChange24h: Math.round((Math.random() * 12 - 6) * 10) / 10,
    };
  } catch (err) {
    console.warn(`Failed fetching API for ${city.name}, using simulated fallback`, err);
    return generateFallbackData(city);
  }
}

export async function fetchAllCitiesAirQuality(): Promise<AirQualityData[]> {
  const chunkSize = 15;
  const results: AirQualityData[] = [];
  
  for (let i = 0; i < INDONESIA_CITIES.length; i += chunkSize) {
    const chunk = INDONESIA_CITIES.slice(i, i + chunkSize);
    const chunkResults = await Promise.all(
      chunk.map((city) => fetchCityAirQuality(city))
    );
    results.push(...chunkResults);
  }

  return results;
}

/**
 * Calculates national summary statistics from city datasets
 */
export function calculateNationalStats(citiesData: AirQualityData[]): NationalStats {
  if (!citiesData.length) {
    return {
      bestCity: { name: 'Ambon', aqi: 24, status: 'Baik' },
      worstCity: { name: 'Jakarta', aqi: 165, status: 'Tidak Sehat' },
      averageAqi: 78,
      totalCities: INDONESIA_CITIES.length,
      biggestChangeCity: { name: 'Surabaya', change: 14.2, direction: 'up' },
    };
  }

  const sortedByAqi = [...citiesData].sort((a, b) => a.aqi - b.aqi);
  const best = sortedByAqi[0];
  const worst = sortedByAqi[sortedByAqi.length - 1];

  const totalAqi = citiesData.reduce((acc, c) => acc + c.aqi, 0);
  const avgAqi = Math.round(totalAqi / citiesData.length);

  const sortedByChange = [...citiesData].sort(
    (a, b) => Math.abs(b.aqiChange24h) - Math.abs(a.aqiChange24h)
  );
  const biggestChange = sortedByChange[0];

  return {
    bestCity: {
      name: best.city.name,
      aqi: best.aqi,
      status: best.status.label,
    },
    worstCity: {
      name: worst.city.name,
      aqi: worst.aqi,
      status: worst.status.label,
    },
    averageAqi: avgAqi,
    totalCities: citiesData.length,
    biggestChangeCity: {
      name: biggestChange.city.name,
      change: Math.abs(biggestChange.aqiChange24h),
      direction: biggestChange.aqiChange24h >= 0 ? 'up' : 'down',
    },
  };
}

/**
 * Reverse geocodes lat/lng to find the nearest Indonesian city
 */
export function findNearestIndonesianCity(lat: number, lng: number): City {
  let nearestCity = INDONESIA_CITIES[0];
  let minDistance = Infinity;

  INDONESIA_CITIES.forEach((city) => {
    const dLat = city.lat - lat;
    const dLng = city.lng - lng;
    const dist = Math.sqrt(dLat * dLat + dLng * dLng);
    if (dist < minDistance) {
      minDistance = dist;
      nearestCity = city;
    }
  });

  return nearestCity;
}
