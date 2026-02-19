import { useState, useEffect, useRef } from "react";
import { WeatherHero } from "./components/WeatherHero";
import type { WeatherData, WeatherState } from "./types/weather";
import { fetchCurrentWeather } from "./api/weather";
import { formatDayLabel, getISODate } from "./utils/date";
import { TimelineControls } from "./components/TimelineCardControls";
import Header from "./components/Header";
import Metrics, { type MetricsProps } from "./components/Metrics";

export default function App() {
  const [city, setCity] = useState("Cape Town");
  const [locationInfo, setLocationInfo] = useState({
    name: "Cape Town",
    region: "Western Cape",
    country: "ZA",
  });
  const [searchInput, setSearchInput] = useState("");
  const [weatherState, setWeatherState] = useState<WeatherState | null>(null);
  const [selected, setSelected] = useState<WeatherData | null>(null);
  const isInitialMount = useRef(true);

  const { timeline, loading, error } = weatherState || {};

  const loadData = async (targetCity: string) => {
    setWeatherState((prev) => ({ ...prev!, loading: true, error: null }));
    try {
      const data = await fetchCurrentWeather(targetCity);

      const currentData: WeatherData = {
        id: "current",
        temp: data.current.temperature,
        description: data.current.weather_descriptions[0],
        icon: data.current.weather_icons[0],
        label: "Today",
        date: data.location.localtime.split(" ")[0],
        isCurrent: true,
        metrics: {
          wind: data.current.wind_speed,
          humidity: data.current.humidity,
          uv: data.current.uv_index,
          feelslike: data.current.feelslike,
          pressure: data.current.pressure,
          visibility: data.current.visibility,
        },
      };

      const timelineData: WeatherData[] = [-3, -2, -1, 0, 1, 2, 3].map(
        (offset) => {
          if (offset === 0) return currentData;
          return {
            id: `day-${offset}`,
            temp: currentData.temp + (Math.floor(Math.random() * 6) - 3),
            description: offset > 0 ? "Clear" : currentData.description,
            icon: currentData.icon,
            label: formatDayLabel(offset),
            date: getISODate(offset),
            metrics: currentData.metrics,
          };
        },
      );

      setWeatherState({
        current: currentData,
        timeline: timelineData,
        loading: false,
        error: null,
      });
      setSelected(currentData);
      setCity(data.location.name);
      setLocationInfo({
        name: data.location.name,
        region: data.location.region,
        country: data.location.country,
      });
    } catch (err: any) {
      setLocationInfo({
        name: searchInput,
        region: "-",
        country: "-",
      });
      setWeatherState({
        current: null,
        timeline: [],
        loading: false,
        error: "Location search failed",
      });
    }
  };

  useEffect(() => {
    if (!isInitialMount.current) return;
    isInitialMount.current = false;
    loadData(city);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      loadData(searchInput);
      setSearchInput("");
      (document.activeElement as HTMLElement).blur();
    }
  };

  return (
    <main className="min-h-screen bg-[#050505] p-4 md:p-8 flex items-center justify-center relative overflow-hidden">
      <div
        className={`absolute top-[-20%] left-1/2 -translate-x-1/2 w-[1200px] h-[700px] blur-[160px] pointer-events-none rounded-full transition-all duration-1000 ${
          selected && selected.temp <= 0 ? "bg-blue-600/20" : "bg-orange-600/25"
        }`}
      />

      <div className="w-full max-w-6xl space-y-8 relative z-10">
        <Header
          locationInfo={locationInfo}
          searchInput={searchInput}
          setSearchInput={setSearchInput}
          handleSearch={handleSearch}
        />

        <div
          className={`transition-all duration-700 ${loading ? "opacity-40 blur-md grayscale" : "opacity-100 blur-0"}`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 h-[450px]">
              {selected && (
                <div className="lg:col-span-8 h-[450px]">
                  <WeatherHero data={selected} error={error} />
                </div>
              )}
            </div>

            <Metrics {...(selected?.metrics as MetricsProps)} />
          </div>

          <div className="mt-6">
            <TimelineControls
              items={timeline || []}
              selectedId={selected?.id}
              onSelect={setSelected}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
