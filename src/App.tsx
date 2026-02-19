import { useState, useEffect, useRef } from 'react';
import { WeatherHero } from './components/WeatherHero';
import type { WeatherData, WeatherState } from './types/weather';
import { fetchCurrentWeather } from './api/weather';
import { formatDayLabel, getISODate } from './utils/date';
import { TimelineControls } from './components/TimelineCardControls';

export default function App() {
  const [weatherState, setWeatherState] = useState<WeatherState | null>(null);
  const [selected, setSelected] = useState<WeatherData | null>(null);
  const isInitialMount = useRef(true);
  const { timeline, loading, error, current } = weatherState || {};

  useEffect(() => {
    if (!isInitialMount.current) return;
    isInitialMount.current = false;

    const loadData = async () => {
      try {
        const raw = await fetchCurrentWeather('Cape Town');
        const timeline: WeatherData[] = [-3, -2, -1, 0, 1, 2, 3].map((offset) => ({
          id: `day-${offset}`,
          temp: offset === 0 ? raw.current.temperature : Math.floor(Math.random() * 10) + 18,
          description: offset === 0 ? raw.current.weather_descriptions[0] : 'Sunny',
          label: offset === 0 ? 'Today' : formatDayLabel(offset),
          date: getISODate(offset),
          isCurrent: offset === 0
        }));

        setWeatherState({ current: timeline[3], timeline, loading: false, error: null });
        setSelected(timeline[3]);
      } catch (err: any) {
        setWeatherState({ current: null, timeline: [], loading: false, error: err.message });
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    if (current && !selected) setSelected(current);
  }, [current, selected]);

  if (loading) return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center">
      <div className="w-12 h-1 w-full max-w-[100px] bg-white/5 rounded-full overflow-hidden">
        <div className="h-full bg-orange-500 animate-[loading_1.5s_infinite]" />
      </div>
    </div>
  );

  return (
    <main className="min-h-screen bg-[#050505] p-4 md:p-8 flex items-center justify-center relative overflow-hidden">
      
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[1200px] h-[700px] bg-orange-600/25 blur-[160px] pointer-events-none rounded-full animate-pulse opacity-60" />
      
      <div className="absolute top-[10%] right-[-10%] w-[500px] h-[500px] bg-blue-500/10 blur-[120px] pointer-events-none rounded-full animate-float" />

      <div className="w-full max-w-6xl space-y-6 md:space-y-8 relative z-10">
        
        <header className="flex justify-between items-end px-4 mb-10 animate-cinematic">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white">
                Cape Town
              </h1>
              <span className="text-orange-500 text-2xl animate-pulse font-light">●</span>
            </div>
            <p className="text-white tracking-[0.4em] uppercase text-[10px] font-black flex items-center gap-2">
              <span className="w-8 h-[1px] bg-white/20" />
              Western Cape Region • ZA
            </p>
          </div>
          
          <div className="hidden md:block">
            <div className="bg-white/5 border border-white/10 backdrop-blur-xl px-5 py-3 rounded-2xl text-right">
              <div className="flex items-center justify-end gap-2 mb-1">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                <span className="text-white text-[10px] font-black uppercase tracking-widest">Live Sync</span>
              </div>
              <p className="text-white text-[10px] font-medium uppercase tracking-tighter">Updated 2m ago</p>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
          <div className="lg:col-span-8 h-[450px] animate-cinematic" style={{ animationDelay: '0.1s' }}>
            {selected && <WeatherHero data={selected} />}
          </div>

          <div className="lg:col-span-4 h-[450px] bg-white/[0.03] backdrop-blur-2xl rounded-[3rem] border border-white/10 p-10 flex flex-col justify-between animate-cinematic" style={{ animationDelay: '0.2s' }}>
             <div>
               <h3 className="text-white text-[10px] uppercase tracking-[0.3em] font-black mb-10">System Metrics</h3>
               <div className="space-y-8">
                  <MetricRow label="Wind Velocity" value="12" unit="km/h" />
                  <MetricRow label="Humidity" value="64" unit="%" />
                  <MetricRow label="UV Index" value="High" color="text-orange-500" />
               </div>
             </div>
          </div>
        </div>

        <div className="animate-cinematic [animation-delay:400ms]">
          <TimelineControls 
            items={timeline || []} 
            selectedId={selected?.id} 
            onSelect={setSelected} 
          />
        </div>

      </div>
    </main>
  );
}

// Sub-component for clean metric rendering
const MetricRow = ({ label, value, unit, color = "text-white" }: any) => (
  <div className="flex justify-between items-center group">
    <span className="text-white text-xs font-bold uppercase tracking-widest group-hover:text-white transition-colors">{label}</span>
    <div className="text-right">
      <span className={`font-mono text-2xl font-medium ${color}`}>{value}</span>
      {unit && <span className="text-white/20 text-xs ml-1 font-bold">{unit}</span>}
    </div>
  </div>
);