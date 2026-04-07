import { useState } from "react";
import { Bell, CheckCircle, Sprout } from "lucide-react";

const CROPS = [
  "Buğday",
  "Arpa",
  "Mısır",
  "Şeker Pancarı",
  "Ayçiçeği",
  "Domates",
  "Elma",
  "Üzüm",
];

const RISK_TYPES = [
  { key: "frost", label: "Don" },
  { key: "drought", label: "Kuraklık" },
  { key: "heavy_rain", label: "Aşırı Yağış" },
] as const;

export default function SubscriptionForm() {
  const [phone, setPhone] = useState("");
  const [crop, setCrop] = useState("");
  const [selectedRisks, setSelectedRisks] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  function toggleRisk(key: string) {
    setSelectedRisks((prev) =>
      prev.includes(key) ? prev.filter((r) => r !== key) : [...prev, key]
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setPhone("");
    setCrop("");
    setSelectedRisks([]);
  }

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <div className="flex items-center gap-2 mb-1">
        <Bell className="w-5 h-5 text-green-600" />
        <h2 className="text-lg font-semibold text-gray-800">
          Uyarı Aboneliği
        </h2>
        <span className="ml-auto text-xs bg-green-100 text-green-700 px-2.5 py-1 rounded-full font-medium">
          Ucretsiz 30 gun deneme
        </span>
      </div>
      <p className="text-sm text-gray-500 mb-5">
        Riskleri anında telefonunuza bildiririz.
      </p>

      {submitted && (
        <div className="flex items-center gap-2 bg-green-50 border border-green-300 text-green-800 rounded-xl p-4 mb-4">
          <CheckCircle className="w-5 h-5 shrink-0" />
          <span className="text-sm font-medium">
            Aboneliğiniz başarıyla oluşturuldu! Uyarılar telefonunuza
            gönderilecek.
          </span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Telefon Numarası
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="05XX XXX XX XX"
            required
            className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-700 placeholder-gray-400"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Mahsul Türü
          </label>
          <div className="relative">
            <Sprout className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <select
              value={crop}
              onChange={(e) => setCrop(e.target.value)}
              required
              className="w-full pl-9 pr-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-700 appearance-none bg-white"
            >
              <option value="">Mahsul seçin...</option>
              {CROPS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Uyarı almak istediğiniz riskler
          </label>
          <div className="flex flex-wrap gap-3">
            {RISK_TYPES.map(({ key, label }) => (
              <label
                key={key}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer border transition-colors text-sm ${
                  selectedRisks.includes(key)
                    ? "bg-green-50 border-green-500 text-green-800"
                    : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100"
                }`}
              >
                <input
                  type="checkbox"
                  checked={selectedRisks.includes(key)}
                  onChange={() => toggleRisk(key)}
                  className="accent-green-600"
                />
                {label}
              </label>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors"
        >
          Uyarı Aboneliği Oluştur
        </button>
      </form>
    </div>
  );
}
