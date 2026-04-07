import { useState } from "react";
import { Loader2, AlertCircle, Wheat } from "lucide-react";
import LocationSelector from "./components/LocationSelector";
import WeatherCard from "./components/WeatherCard";
import RiskPanel from "./components/RiskPanel";
import ForecastChart from "./components/ForecastChart";
import SubscriptionForm from "./components/SubscriptionForm";
import CropSelector from "./components/CropSelector";
import WeatherMap from "./components/WeatherMap";
import { useWeather } from "./hooks/useWeather";
import type { CropType, CityCoords } from "./types/weather";

const TURKEY_CITIES: CityCoords[] = [
  { name: "Konya", lat: 37.87, lon: 32.48 },
  { name: "Ankara", lat: 39.93, lon: 32.86 },
  { name: "İzmir", lat: 38.42, lon: 27.14 },
  { name: "Antalya", lat: 36.9, lon: 30.7 },
  { name: "Bursa", lat: 40.19, lon: 29.06 },
  { name: "Adana", lat: 37.0, lon: 35.33 },
  { name: "Eskişehir", lat: 39.78, lon: 30.52 },
  { name: "Kayseri", lat: 38.73, lon: 35.49 },
  { name: "Samsun", lat: 41.29, lon: 36.33 },
  { name: "Diyarbakır", lat: 37.91, lon: 40.24 },
  { name: "Gaziantep", lat: 37.07, lon: 37.38 },
  { name: "Şanlıurfa", lat: 37.16, lon: 38.79 },
  { name: "Trabzon", lat: 41.0, lon: 39.72 },
  { name: "Erzurum", lat: 39.91, lon: 41.28 },
  { name: "Mersin", lat: 36.81, lon: 34.64 },
];

export default function App() {
  const [city, setCity] = useState("Konya");
  const [selectedCrop, setSelectedCrop] = useState<CropType | undefined>();
  const { currentWeather, forecast, riskAlerts, loading, error } = useWeather(
    city,
    selectedCrop
  );

  return (
    <div className="min-h-screen bg-green-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-green-700 to-green-800 text-white shadow-lg">
        <div className="max-w-6xl mx-auto px-4 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white/15 p-2 rounded-xl">
              <Wheat className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">AgroWatch</h1>
              <p className="text-green-200 text-sm">
                Tarimsal Erken Uyari Platformu
              </p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-green-200 text-sm">
            <span className="bg-green-600/50 px-3 py-1 rounded-full">
              Canli Veri
            </span>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-4 py-8 space-y-6">
        {/* Konum + Mahsul Seçimi */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <LocationSelector onCityChange={setCity} currentCity={city} />
          <CropSelector selected={selectedCrop} onChange={setSelectedCrop} />
        </div>

        {/* Harita */}
        <WeatherMap
          cities={TURKEY_CITIES}
          currentCity={city}
          weather={currentWeather}
          onCitySelect={setCity}
        />

        {loading && (
          <div className="flex items-center justify-center gap-3 py-16">
            <Loader2 className="w-8 h-8 text-green-600 animate-spin" />
            <span className="text-gray-600 text-lg">
              Veriler yukleniyor...
            </span>
          </div>
        )}

        {error && (
          <div className="flex items-center gap-3 bg-red-50 border border-red-300 text-red-800 rounded-2xl p-5">
            <AlertCircle className="w-6 h-6 shrink-0" />
            <div>
              <p className="font-semibold">Hata</p>
              <p className="text-sm mt-0.5">{error}</p>
            </div>
          </div>
        )}

        {!loading && !error && currentWeather && (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <WeatherCard weather={currentWeather} />
              <RiskPanel alerts={riskAlerts} />
            </div>

            {forecast.length > 0 && <ForecastChart forecast={forecast} />}

            <SubscriptionForm />
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-green-800 text-green-200 text-center py-6 mt-12">
        <p className="text-sm">
          Konya Buyuksehir Belediyesi Tarim Teknolojileri Ideathonu 2026
        </p>
        <p className="text-xs text-green-400 mt-1">
          AgroWatch &copy; {new Date().getFullYear()} — Tum haklar saklidir.
        </p>
      </footer>
    </div>
  );
}
