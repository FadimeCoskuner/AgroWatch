import type {
  CurrentWeather,
  ForecastDay,
  RiskAlert,
  CropType,
  CropRisk,
} from "../types/weather";

const CROP_DATA: Record<CropType, CropRisk> = {
  Buğday: {
    crop: "Buğday",
    frostThreshold: -2,
    heatThreshold: 35,
    optimalHumidityMin: 40,
    optimalHumidityMax: 70,
    droughtSensitivity: "medium",
    label: "Buğday",
  },
  Arpa: {
    crop: "Arpa",
    frostThreshold: -1,
    heatThreshold: 33,
    optimalHumidityMin: 40,
    optimalHumidityMax: 65,
    droughtSensitivity: "medium",
    label: "Arpa",
  },
  Mısır: {
    crop: "Mısır",
    frostThreshold: 2,
    heatThreshold: 38,
    optimalHumidityMin: 50,
    optimalHumidityMax: 80,
    droughtSensitivity: "high",
    label: "Mısır",
  },
  "Şeker Pancarı": {
    crop: "Şeker Pancarı",
    frostThreshold: -3,
    heatThreshold: 30,
    optimalHumidityMin: 60,
    optimalHumidityMax: 80,
    droughtSensitivity: "high",
    label: "Şeker Pancarı",
  },
  Ayçiçeği: {
    crop: "Ayçiçeği",
    frostThreshold: 0,
    heatThreshold: 35,
    optimalHumidityMin: 40,
    optimalHumidityMax: 65,
    droughtSensitivity: "low",
    label: "Ayçiçeği",
  },
  Domates: {
    crop: "Domates",
    frostThreshold: 5,
    heatThreshold: 35,
    optimalHumidityMin: 50,
    optimalHumidityMax: 70,
    droughtSensitivity: "high",
    label: "Domates",
  },
  Elma: {
    crop: "Elma",
    frostThreshold: -1,
    heatThreshold: 32,
    optimalHumidityMin: 50,
    optimalHumidityMax: 75,
    droughtSensitivity: "medium",
    label: "Elma",
  },
  Üzüm: {
    crop: "Üzüm",
    frostThreshold: 0,
    heatThreshold: 38,
    optimalHumidityMin: 40,
    optimalHumidityMax: 65,
    droughtSensitivity: "medium",
    label: "Üzüm",
  },
};

export const CROP_LIST = Object.keys(CROP_DATA) as CropType[];

export function calculateRisks(
  current: CurrentWeather,
  forecast: ForecastDay[],
  selectedCrop?: CropType
): RiskAlert[] {
  const alerts: RiskAlert[] = [];

  // --- GENEL RİSKLER ---

  // Don riski
  if (current.feelsLike < 0) {
    alerts.push({
      type: "frost",
      level: "critical",
      title: "Kritik Don Tehlikesi",
      description: `Hissedilen sıcaklık ${current.feelsLike}°C ile donma noktasının çok altında. Bitkiler ciddi zarar görebilir.`,
      recommendation: "Bitkilerinizi örtün, sulama sistemlerini durdurun.",
    });
  } else if (current.feelsLike <= 2) {
    alerts.push({
      type: "frost",
      level: "high",
      title: "Yüksek Don Riski",
      description: `Hissedilen sıcaklık ${current.feelsLike}°C. Gece saatlerinde don oluşma ihtimali çok yüksek.`,
      recommendation: "Bitkilerinizi örtün, sulama sistemlerini durdurun.",
    });
  } else if (current.feelsLike <= 5) {
    alerts.push({
      type: "frost",
      level: "medium",
      title: "Don İhtimali",
      description: `Hissedilen sıcaklık ${current.feelsLike}°C. Gece saatlerinde don riski bulunuyor.`,
      recommendation: "Bitkilerinizi örtün, sulama sistemlerini durdurun.",
    });
  }

  // Kuraklık riski
  const totalPrecip = forecast.reduce((sum, d) => sum + d.precipitation, 0);
  const avgHumidity =
    forecast.length > 0
      ? forecast.reduce((sum, d) => sum + d.humidity, 0) / forecast.length
      : current.humidity;

  if (totalPrecip < 5 && avgHumidity < 30) {
    alerts.push({
      type: "drought",
      level: "high",
      title: "Yüksek Kuraklık Riski",
      description: `5 günlük toplam yağış ${totalPrecip}mm, ortalama nem %${Math.round(avgHumidity)}. Toprak nemi kritik seviyede düşebilir.`,
      recommendation: "Damla sulama sistemini aktif edin.",
    });
  } else if (totalPrecip < 10 && avgHumidity < 40) {
    alerts.push({
      type: "drought",
      level: "medium",
      title: "Kuraklık İhtimali",
      description: `5 günlük toplam yağış ${totalPrecip}mm, ortalama nem %${Math.round(avgHumidity)}. Su tasarrufu önlemleri önerilir.`,
      recommendation: "Damla sulama sistemini aktif edin.",
    });
  }

  // Aşırı yağış riski
  for (const day of forecast) {
    if (day.precipitation > 30) {
      alerts.push({
        type: "heavy_rain",
        level: "critical",
        title: "Kritik Aşırı Yağış Uyarısı",
        description: `${formatDate(day.date)} tarihinde ${day.precipitation}mm yağış bekleniyor. Sel ve su baskını riski var.`,
        recommendation:
          "Drenaj kanallarını kontrol edin, hasat ertelenebilir.",
      });
      break;
    } else if (day.precipitation > 15) {
      alerts.push({
        type: "heavy_rain",
        level: "high",
        title: "Aşırı Yağış Uyarısı",
        description: `${formatDate(day.date)} tarihinde ${day.precipitation}mm yağış bekleniyor.`,
        recommendation:
          "Drenaj kanallarını kontrol edin, hasat ertelenebilir.",
      });
      break;
    }
  }

  // --- MAHSUL BAZLI RİSKLER ---
  if (selectedCrop) {
    const crop = CROP_DATA[selectedCrop];
    if (crop) {
      // Mahsule özel don riski
      if (current.feelsLike <= crop.frostThreshold) {
        alerts.push({
          type: "crop_specific",
          level: "critical",
          title: `${crop.label} İçin Don Tehlikesi`,
          description: `${crop.label} için kritik sıcaklık eşiği ${crop.frostThreshold}°C. Şu an hissedilen sıcaklık ${current.feelsLike}°C — ürününüz ciddi zarar görebilir.`,
          recommendation: `${crop.label} için koruyucu örtü kullanın, sera kapılarını kapatın.`,
          crop: selectedCrop,
        });
      } else if (current.feelsLike <= crop.frostThreshold + 3) {
        alerts.push({
          type: "crop_specific",
          level: "high",
          title: `${crop.label} İçin Don Uyarısı`,
          description: `Sıcaklık ${crop.label} için kritik eşik olan ${crop.frostThreshold}°C'ye yaklaşıyor (şu an ${current.feelsLike}°C).`,
          recommendation: `${crop.label} tarlalarınızı gece saatlerinde kontrol edin.`,
          crop: selectedCrop,
        });
      }

      // Mahsule özel sıcaklık stresi
      if (current.temperature >= crop.heatThreshold) {
        alerts.push({
          type: "crop_specific",
          level: "high",
          title: `${crop.label} İçin Sıcaklık Stresi`,
          description: `${current.temperature}°C sıcaklık, ${crop.label} için üst limit olan ${crop.heatThreshold}°C'yi aşıyor. Verim kaybı olabilir.`,
          recommendation: `Gölgeleme uygulaması yapın, sulama sıklığını artırın.`,
          crop: selectedCrop,
        });
      }

      // Mahsule özel kuraklık hassasiyeti
      if (crop.droughtSensitivity === "high" && totalPrecip < 10) {
        alerts.push({
          type: "crop_specific",
          level: "high",
          title: `${crop.label} Kuraklık Hassasiyeti`,
          description: `${crop.label} yüksek su ihtiyacı olan bir üründür. 5 günlük yağış sadece ${totalPrecip}mm — sulama şart.`,
          recommendation: `${crop.label} için damla sulama veya yağmurlama sistemini hemen devreye alın.`,
          crop: selectedCrop,
        });
      }

      // Nem uyarısı
      if (avgHumidity > crop.optimalHumidityMax) {
        alerts.push({
          type: "crop_specific",
          level: "medium",
          title: `${crop.label} İçin Yüksek Nem`,
          description: `Ortalama nem %${Math.round(avgHumidity)}, ${crop.label} için ideal üst sınır %${crop.optimalHumidityMax}. Mantar hastalıkları riski artıyor.`,
          recommendation: `Fungisit uygulaması düşünün, havalandırmayı artırın.`,
          crop: selectedCrop,
        });
      }
    }
  }

  return alerts.filter((a) => a.level !== "low");
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("tr-TR", { day: "numeric", month: "long" });
}
