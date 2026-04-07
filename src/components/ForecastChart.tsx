import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { BarChart3 } from "lucide-react";
import type { ForecastDay } from "../types/weather";

interface ForecastChartProps {
  forecast: ForecastDay[];
}

export default function ForecastChart({ forecast }: ForecastChartProps) {
  const chartData = forecast.map((day) => ({
    date: formatDate(day.date),
    "Yağış (mm)": day.precipitation,
    "Maks. Sıcaklık (°C)": day.maxTemp,
    "Min. Sıcaklık (°C)": day.minTemp,
  }));

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <div className="flex items-center gap-2 mb-6">
        <BarChart3 className="w-5 h-5 text-green-600" />
        <h2 className="text-lg font-semibold text-gray-800">
          5 Günlük Tahmin
        </h2>
      </div>

      <ResponsiveContainer width="100%" height={320}>
        <ComposedChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 13, fill: "#6b7280" }}
            tickLine={false}
          />
          <YAxis
            yAxisId="temp"
            orientation="left"
            tick={{ fontSize: 13, fill: "#6b7280" }}
            tickLine={false}
            unit="°C"
          />
          <YAxis
            yAxisId="rain"
            orientation="right"
            tick={{ fontSize: 13, fill: "#6b7280" }}
            tickLine={false}
            unit="mm"
          />
          <Tooltip
            contentStyle={{
              borderRadius: "12px",
              border: "1px solid #e5e7eb",
              boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
            }}
          />
          <Legend wrapperStyle={{ fontSize: 13 }} />
          <Bar
            yAxisId="rain"
            dataKey="Yağış (mm)"
            fill="#3b82f6"
            radius={[4, 4, 0, 0]}
            barSize={32}
            opacity={0.7}
          />
          <Line
            yAxisId="temp"
            type="monotone"
            dataKey="Maks. Sıcaklık (°C)"
            stroke="#f97316"
            strokeWidth={2.5}
            dot={{ r: 4, fill: "#f97316" }}
          />
          <Line
            yAxisId="temp"
            type="monotone"
            dataKey="Min. Sıcaklık (°C)"
            stroke="#06b6d4"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={{ r: 3, fill: "#06b6d4" }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return `${date.getDate()}/${date.getMonth() + 1}`;
}
