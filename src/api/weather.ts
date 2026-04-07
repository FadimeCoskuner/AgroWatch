import axios from "axios";
import type { CurrentWeather, ForecastDay } from "../types/weather";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = "https://api.weatherapi.com/v1";

// WMO / condition kodunu Türkçe açıklamaya çevir
function translateCondition(text: string): string {
  const map: Record<string, string> = {
    Sunny: "Güneşli",
    Clear: "Açık",
    "Partly cloudy": "Parçalı bulutlu",
    "Partly Cloudy": "Parçalı bulutlu",
    Cloudy: "Bulutlu",
    Overcast: "Kapalı",
    Mist: "Sisli",
    Fog: "Sisli",
    "Freezing fog": "Dondurucu sis",
    "Patchy rain possible": "Yer yer yağmur ihtimali",
    "Patchy rain nearby": "Yer yer yağmur ihtimali",
    "Patchy snow possible": "Yer yer kar ihtimali",
    "Patchy sleet possible": "Yer yer sulu kar ihtimali",
    "Light rain": "Hafif yağmur",
    "Moderate rain": "Orta yağmur",
    "Heavy rain": "Şiddetli yağmur",
    "Light snow": "Hafif kar",
    "Moderate snow": "Orta kar",
    "Heavy snow": "Yoğun kar",
    "Light drizzle": "Hafif çisenti",
    "Moderate or heavy rain shower": "Orta/şiddetli sağanak",
    "Torrential rain shower": "Şiddetli sağanak",
    Thunderstorm: "Gök gürültülü fırtına",
    "Patchy light rain with thunder": "Gök gürültülü hafif yağmur",
    "Moderate or heavy rain with thunder": "Gök gürültülü şiddetli yağmur",
  };
  return map[text] ?? text;
}

function conditionToCode(conditionCode: number): number {
  // WeatherAPI condition kodunu WMO koduna çevir (ikon için)
  if (conditionCode === 1000) return 0; // Sunny/Clear
  if (conditionCode === 1003) return 2; // Partly cloudy
  if (conditionCode <= 1009) return 3; // Cloudy/Overcast
  if (conditionCode <= 1030) return 45; // Mist/Fog
  if (conditionCode <= 1072) return 51; // Drizzle
  if (conditionCode <= 1117) return 71; // Snow
  if (conditionCode <= 1150) return 51; // Drizzle
  if (conditionCode <= 1201) return 61; // Rain
  if (conditionCode <= 1264) return 80; // Showers
  if (conditionCode >= 1273) return 95; // Thunder
  return 3;
}

export async function fetchCurrentWeather(
  city: string
): Promise<CurrentWeather> {
  const { data } = await axios.get(`${BASE_URL}/current.json`, {
    params: { key: API_KEY, q: city, lang: "tr" },
  });

  return {
    city: data.location.name,
    temperature: Math.round(data.current.temp_c),
    feelsLike: Math.round(data.current.feelslike_c),
    humidity: data.current.humidity,
    windSpeed: Math.round((data.current.wind_kph / 3.6) * 10) / 10,
    weatherCode: conditionToCode(data.current.condition.code),
    description: translateCondition(data.current.condition.text),
  };
}

export async function fetchForecast(city: string): Promise<ForecastDay[]> {
  const { data } = await axios.get(`${BASE_URL}/forecast.json`, {
    params: { key: API_KEY, q: city, days: 5, lang: "tr" },
  });

  return data.forecast.forecastday.map(
    (day: {
      date: string;
      day: {
        mintemp_c: number;
        maxtemp_c: number;
        totalprecip_mm: number;
        avghumidity: number;
      };
    }) => ({
      date: day.date,
      minTemp: Math.round(day.day.mintemp_c),
      maxTemp: Math.round(day.day.maxtemp_c),
      precipitation: Math.round(day.day.totalprecip_mm * 10) / 10,
      humidity: Math.round(day.day.avghumidity),
    })
  );
}
