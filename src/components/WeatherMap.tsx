import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { useEffect } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Map as MapIcon } from "lucide-react";
import type { CityCoords, CurrentWeather } from "../types/weather";

interface WeatherMapProps {
  cities: CityCoords[];
  currentCity: string;
  weather: CurrentWeather | null;
  onCitySelect: (city: string) => void;
}

// Leaflet default marker fix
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

const activeIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [30, 49],
  iconAnchor: [15, 49],
  popupAnchor: [1, -40],
  shadowSize: [49, 49],
  className: "active-marker",
});

function FlyToCity({
  city,
  cities,
}: {
  city: string;
  cities: CityCoords[];
}) {
  const map = useMap();

  useEffect(() => {
    const found = cities.find(
      (c) => c.name.toLowerCase() === city.toLowerCase()
    );
    if (found) {
      map.flyTo([found.lat, found.lon], 8, { duration: 1.2 });
    }
  }, [city, cities, map]);

  return null;
}

export default function WeatherMap({
  cities,
  currentCity,
  weather,
  onCitySelect,
}: WeatherMapProps) {
  const center = cities.find(
    (c) => c.name.toLowerCase() === currentCity.toLowerCase()
  ) ?? { lat: 39.0, lon: 32.0 };

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <div className="flex items-center gap-2 mb-4">
        <MapIcon className="w-5 h-5 text-green-600" />
        <h2 className="text-lg font-semibold text-gray-800">Harita</h2>
      </div>

      <div className="rounded-xl overflow-hidden border border-gray-200">
        <MapContainer
          center={[center.lat, center.lon]}
          zoom={6}
          scrollWheelZoom={true}
          style={{ height: "400px", width: "100%" }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <FlyToCity city={currentCity} cities={cities} />

          {cities.map((c) => {
            const isActive =
              c.name.toLowerCase() === currentCity.toLowerCase();
            return (
              <Marker
                key={c.name}
                position={[c.lat, c.lon]}
                icon={isActive ? activeIcon : defaultIcon}
                eventHandlers={{
                  click: () => onCitySelect(c.name),
                }}
              >
                <Popup>
                  <div className="text-center">
                    <p className="font-bold text-gray-800">{c.name}</p>
                    {isActive && weather && (
                      <div className="mt-1">
                        <p className="text-lg font-bold text-green-700">
                          {weather.temperature}°C
                        </p>
                        <p className="text-xs text-gray-500 capitalize">
                          {weather.description}
                        </p>
                      </div>
                    )}
                    {!isActive && (
                      <button
                        onClick={() => onCitySelect(c.name)}
                        className="mt-1 text-xs text-green-600 font-medium hover:underline"
                      >
                        Bu şehri seç
                      </button>
                    )}
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>
    </div>
  );
}
