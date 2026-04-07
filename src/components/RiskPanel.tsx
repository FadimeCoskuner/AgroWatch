import {
  AlertTriangle,
  Snowflake,
  CloudRain,
  Sun,
  ShieldCheck,
  Sprout,
} from "lucide-react";
import type { RiskAlert, RiskLevel } from "../types/weather";

interface RiskPanelProps {
  alerts: RiskAlert[];
}

const levelStyles: Record<RiskLevel, string> = {
  low: "bg-green-50 border-green-400 text-green-800",
  medium: "bg-yellow-100 border-yellow-500 text-yellow-800",
  high: "bg-orange-100 border-orange-500 text-orange-800",
  critical: "bg-red-100 border-red-500 text-red-800",
};

const levelLabels: Record<RiskLevel, string> = {
  low: "Dusuk",
  medium: "Orta",
  high: "Yuksek",
  critical: "Kritik",
};

function getRiskIcon(type: RiskAlert["type"]) {
  switch (type) {
    case "frost":
      return <Snowflake className="w-6 h-6" />;
    case "drought":
      return <Sun className="w-6 h-6" />;
    case "heavy_rain":
      return <CloudRain className="w-6 h-6" />;
    case "crop_specific":
      return <Sprout className="w-6 h-6" />;
  }
}

export default function RiskPanel({ alerts }: RiskPanelProps) {
  const generalAlerts = alerts.filter((a) => a.type !== "crop_specific");
  const cropAlerts = alerts.filter((a) => a.type === "crop_specific");

  if (alerts.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-md p-6">
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="w-5 h-5 text-green-600" />
          <h2 className="text-lg font-semibold text-gray-800">Risk Analizi</h2>
        </div>
        <div className="flex items-center gap-3 bg-green-50 border border-green-300 rounded-xl p-4">
          <ShieldCheck className="w-8 h-8 text-green-600 shrink-0" />
          <div>
            <p className="font-semibold text-green-800">
              Aktif risk tespit edilmedi
            </p>
            <p className="text-sm text-green-600 mt-0.5">
              Hava kosullari tarimsal faaliyetler icin uygun gorunuyor.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <div className="flex items-center gap-2 mb-4">
        <AlertTriangle className="w-5 h-5 text-orange-500" />
        <h2 className="text-lg font-semibold text-gray-800">Risk Analizi</h2>
        <span className="ml-auto text-sm bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-medium">
          {alerts.length} uyari
        </span>
      </div>

      <div className="space-y-3">
        {generalAlerts.map((alert, index) => (
          <div
            key={`gen-${index}`}
            className={`border-l-4 rounded-xl p-4 ${levelStyles[alert.level]}`}
          >
            <div className="flex items-start gap-3">
              <div className="shrink-0 mt-0.5">{getRiskIcon(alert.type)}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-semibold">{alert.title}</h3>
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-white/60">
                    {levelLabels[alert.level]}
                  </span>
                </div>
                <p className="text-sm mt-1 opacity-90">{alert.description}</p>
                <p className="text-sm mt-2 font-medium">
                  Oneri: {alert.recommendation}
                </p>
              </div>
            </div>
          </div>
        ))}

        {cropAlerts.length > 0 && (
          <>
            <div className="flex items-center gap-2 mt-4 mb-1">
              <Sprout className="w-4 h-4 text-green-600" />
              <span className="text-sm font-semibold text-green-700">
                Mahsul Bazli Uyarilar
              </span>
            </div>
            {cropAlerts.map((alert, index) => (
              <div
                key={`crop-${index}`}
                className={`border-l-4 rounded-xl p-4 ${levelStyles[alert.level]}`}
              >
                <div className="flex items-start gap-3">
                  <div className="shrink-0 mt-0.5">
                    {getRiskIcon(alert.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold">{alert.title}</h3>
                      <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-white/60">
                        {levelLabels[alert.level]}
                      </span>
                    </div>
                    <p className="text-sm mt-1 opacity-90">
                      {alert.description}
                    </p>
                    <p className="text-sm mt-2 font-medium">
                      Oneri: {alert.recommendation}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
