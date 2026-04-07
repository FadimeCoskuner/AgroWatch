export interface CurrentWeather {
  city: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  weatherCode: number;
  description: string;
}

export interface ForecastDay {
  date: string;
  minTemp: number;
  maxTemp: number;
  precipitation: number;
  humidity: number;
}

export type RiskLevel = "low" | "medium" | "high" | "critical";

export type CropType =
  | "Buğday"
  | "Arpa"
  | "Mısır"
  | "Şeker Pancarı"
  | "Ayçiçeği"
  | "Domates"
  | "Elma"
  | "Üzüm";

export interface CropRisk {
  crop: CropType;
  frostThreshold: number;
  heatThreshold: number;
  optimalHumidityMin: number;
  optimalHumidityMax: number;
  droughtSensitivity: "low" | "medium" | "high";
  label: string;
}

export interface RiskAlert {
  type: "frost" | "drought" | "heavy_rain" | "crop_specific";
  level: RiskLevel;
  title: string;
  description: string;
  recommendation: string;
  crop?: CropType;
}

export interface CityCoords {
  name: string;
  lat: number;
  lon: number;
}

export interface WeatherState {
  currentWeather: CurrentWeather | null;
  forecast: ForecastDay[];
  riskAlerts: RiskAlert[];
  loading: boolean;
  error: string | null;
}
