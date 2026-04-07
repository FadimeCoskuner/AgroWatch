import {
  Thermometer,
  Droplets,
  Wind,
  MapPin,
  Sun,
  Cloud,
  CloudDrizzle,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudFog,
} from "lucide-react";
import type { CurrentWeather } from "../types/weather";

interface WeatherCardProps {
  weather: CurrentWeather;
}

function WeatherIcon({ code }: { code: number }) {
  const cls = "w-16 h-16 text-yellow-500";

  if (code === 0 || code === 1) return <Sun className={cls} />;
  if (code === 2 || code === 3) return <Cloud className={`${cls} text-gray-400`} />;
  if (code >= 45 && code <= 48) return <CloudFog className={`${cls} text-gray-400`} />;
  if (code >= 51 && code <= 55) return <CloudDrizzle className={`${cls} text-blue-400`} />;
  if (code >= 61 && code <= 82) return <CloudRain className={`${cls} text-blue-500`} />;
  if (code >= 71 && code <= 86) return <CloudSnow className={`${cls} text-cyan-400`} />;
  if (code >= 95) return <CloudLightning className={`${cls} text-yellow-600`} />;
  return <Sun className={cls} />;
}

export default function WeatherCard({ weather }: WeatherCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <div className="flex items-center gap-2 mb-4">
        <MapPin className="w-5 h-5 text-green-600" />
        <h2 className="text-lg font-semibold text-gray-800">{weather.city}</h2>
      </div>

      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-5xl font-bold text-gray-900">
            {weather.temperature}°C
          </p>
          <p className="text-gray-500 mt-1 capitalize">{weather.description}</p>
        </div>
        <WeatherIcon code={weather.weatherCode} />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="flex flex-col items-center gap-1 bg-blue-50 rounded-xl p-3">
          <Thermometer className="w-5 h-5 text-blue-600" />
          <span className="text-xs text-gray-500">Hissedilen</span>
          <span className="font-semibold text-gray-800">
            {weather.feelsLike}°C
          </span>
        </div>
        <div className="flex flex-col items-center gap-1 bg-cyan-50 rounded-xl p-3">
          <Droplets className="w-5 h-5 text-cyan-600" />
          <span className="text-xs text-gray-500">Nem</span>
          <span className="font-semibold text-gray-800">
            %{weather.humidity}
          </span>
        </div>
        <div className="flex flex-col items-center gap-1 bg-teal-50 rounded-xl p-3">
          <Wind className="w-5 h-5 text-teal-600" />
          <span className="text-xs text-gray-500">Ruzgar</span>
          <span className="font-semibold text-gray-800">
            {weather.windSpeed} m/s
          </span>
        </div>
      </div>
    </div>
  );
}
