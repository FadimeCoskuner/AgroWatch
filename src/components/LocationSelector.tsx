import { useState } from "react";
import { Search, MapPin } from "lucide-react";

interface LocationSelectorProps {
  onCityChange: (city: string) => void;
  currentCity: string;
}

const CITIES = [
  "Konya",
  "Ankara",
  "İzmir",
  "Antalya",
  "Bursa",
  "Adana",
  "Eskişehir",
];

export default function LocationSelector({
  onCityChange,
  currentCity,
}: LocationSelectorProps) {
  const [input, setInput] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (input.trim()) {
      onCityChange(input.trim());
      setInput("");
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <div className="flex items-center gap-2 mb-4">
        <MapPin className="w-5 h-5 text-green-600" />
        <h2 className="text-lg font-semibold text-gray-800">Konum Seçin</h2>
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Şehir adı yazın..."
          className="flex-1 px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-700 placeholder-gray-400"
        />
        <button
          type="submit"
          className="px-4 py-2.5 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors flex items-center gap-2"
        >
          <Search className="w-4 h-4" />
          Ara
        </button>
      </form>

      <div className="flex flex-wrap gap-2">
        {CITIES.map((city) => (
          <button
            key={city}
            onClick={() => onCityChange(city)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              currentCity === city
                ? "bg-green-600 text-white"
                : "bg-green-50 text-green-700 hover:bg-green-100 border border-green-200"
            }`}
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  );
}
