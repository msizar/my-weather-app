import type React from "react";

interface MetricRowProps {
  label: string;
  value: number;
  unit: string;
  color?: string;
}

const MetricRow: React.FC<MetricRowProps> = ({ label, value, unit, color = "text-white" }: any) => (
  <div className="flex justify-between items-center group">
    <span className="text-white/30 text-[10px] font-black uppercase tracking-[0.15em] group-hover:text-white/60 transition-colors">
      {label}
    </span>
    <div className="text-right">
      <span className={`font-mono text-2xl font-medium ${color}`}>{value}</span>
      {unit && (
        <span className="text-white/20 text-[10px] ml-1 font-black uppercase">
          {unit}
        </span>
      )}
    </div>
  </div>
);

export interface MetricsProps {
    wind: number;
    humidity: number;
    uv: number;
    feelslike: number;
    pressure: number;
    visibility: number;
}

const Metrics: React.FC<MetricsProps> = (metrics) => {
  return (
    <div className="lg:col-span-4 h-[450px] bg-white/[0.03] backdrop-blur-3xl rounded-[3rem] border border-white/10 p-10 flex flex-col justify-between shadow-2xl">
      <div>
        <div className="flex items-center gap-2 mb-10">
          <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
          <h3 className="text-white text-[10px] uppercase tracking-[0.3em] font-black">
            Environmental Metrics
          </h3>
        </div>

        <div className="space-y-8">
          <MetricRow
            label="Real Feel"
            value={metrics?.feelslike ?? "--"}
            unit="°"
          />
          <MetricRow
            label="Wind Speed"
            value={metrics?.wind ?? "--"}
            unit="km/h"
          />
          <MetricRow
            label="Humidity"
            value={metrics?.humidity ?? "--"}
            unit="%"
          />
          <MetricRow
            label="Pressure"
            value={metrics?.pressure ?? "--"}
            unit="hPa"
          />
        </div>
      </div>

      <div className="pt-6 border-t border-white/5 flex items-center justify-between">
        <span className="text-white/20 text-[9px] font-black uppercase tracking-widest">
          UV Level:{" "}
          <span className="text-white/60">{metrics?.uv}</span>
        </span>
        <div
          className={`w-1.5 h-1.5 rounded-full ${metrics?.uv && metrics.uv > 5 ? "bg-red-500" : "bg-green-500"}`}
        />
      </div>
    </div>
  );
};

export default Metrics;

