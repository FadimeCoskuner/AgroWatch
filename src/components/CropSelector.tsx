import { Sprout } from "lucide-react";
import type { CropType } from "../types/weather";
import { CROP_LIST } from "../utils/riskEngine";

interface CropSelectorProps {
  selected: CropType | undefined;
  onChange: (crop: CropType | undefined) => void;
}

const CROP_ICONS: Record<CropType, string> = {
  Buğday: "🌾",
  Arpa: "🌿",
  Mısır: "🌽",
  "Şeker Pancarı": "🥬",
  Ayçiçeği: "🌻",
  Domates: "🍅",
  Elma: "🍎",
  Üzüm: "🍇",
};

export default function CropSelector({ selected, onChange }: CropSelectorProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <div className="flex items-center gap-2 mb-4">
        <Sprout className="w-5 h-5 text-green-600" />
        <h2 className="text-lg font-semibold text-gray-800">Mahsul Seçin</h2>
        <span className="ml-auto text-xs text-gray-400">
          Ürüne özel risk analizi
        </span>
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
        {CROP_LIST.map((crop) => (
          <button
            key={crop}
            onClick={() => onChange(selected === crop ? undefined : crop)}
            className={`flex flex-col items-center gap-1 p-3 rounded-xl text-xs font-medium transition-all ${
              selected === crop
                ? "bg-green-100 border-2 border-green-500 text-green-800 shadow-sm"
                : "bg-gray-50 border-2 border-transparent text-gray-600 hover:bg-green-50 hover:border-green-200"
            }`}
          >
            <span className="text-2xl">{CROP_ICONS[crop]}</span>
            <span className="truncate w-full text-center">{crop}</span>
          </button>
        ))}
      </div>

      {selected && (
        <div className="mt-3 text-sm text-green-700 bg-green-50 rounded-lg px-3 py-2">
          <span className="font-medium">{CROP_ICONS[selected]} {selected}</span> için özel risk analizi aktif
        </div>
      )}
    </div>
  );
}
