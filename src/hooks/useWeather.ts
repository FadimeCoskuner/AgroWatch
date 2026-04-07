import { useState, useEffect } from "react";
import { fetchCurrentWeather, fetchForecast } from "../api/weather";
import { calculateRisks } from "../utils/riskEngine";
import type {
  CurrentWeather,
  ForecastDay,
  RiskAlert,
  CropType,
} from "../types/weather";

export function useWeather(city: string, selectedCrop?: CropType) {
  const [currentWeather, setCurrentWeather] = useState<CurrentWeather | null>(
    null
  );
  const [forecast, setForecast] = useState<ForecastDay[]>([]);
  const [riskAlerts, setRiskAlerts] = useState<RiskAlert[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!city.trim()) return;

    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);

      try {
        const [current, forecastData] = await Promise.all([
          fetchCurrentWeather(city),
          fetchForecast(city),
        ]);

        if (cancelled) return;

        setCurrentWeather(current);
        setForecast(forecastData);
        setRiskAlerts(calculateRisks(current, forecastData, selectedCrop));
      } catch (err) {
        if (cancelled) return;
        setError(
          err instanceof Error
            ? err.message
            : "Hava durumu verileri alınamadı. Lütfen şehir adını kontrol edin."
        );
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [city, selectedCrop]);

  return { currentWeather, forecast, riskAlerts, loading, error };
}
