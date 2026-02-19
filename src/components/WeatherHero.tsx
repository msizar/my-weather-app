import type { WeatherData } from '../types/weather';

interface WeatherHeroProps {
  data: WeatherData | null;
  error?: string | null;
}

export const WeatherHero = ({ data, error }: WeatherHeroProps) => {
  return (
    <div className="relative w-full h-full bg-white/[0.03] backdrop-blur-3xl rounded-[3rem] border border-white/10 p-12 overflow-hidden group shadow-2xl transition-all duration-500">
      <div className={`absolute -top-24 -right-24 w-64 h-64 blur-[100px] rounded-full transition-colors duration-1000 ${
        error ? 'bg-red-500/20' : 'bg-orange-500/10'
      }`} />

      <div className="relative z-10 h-full flex flex-col justify-between">
        {error ? (
          <div className="flex flex-col justify-center h-full space-y-6 animate-cinematic">
            <div>
              <p className="text-red-500 text-[10px] font-black uppercase tracking-[0.5em] mb-4">
                Connection Interrupted
              </p>
              <h2 className="text-white text-4xl font-bold tracking-tighter leading-tight max-w-md">
                We couldn't locate that environment.
              </h2>
              <p className="text-white/40 mt-4 text-sm font-medium tracking-wide max-w-xs">
                {error}. Please verify the city name or check your satellite connection.
              </p>
            </div>
            
            <div className="flex items-center gap-4 text-white/20">
              <div className="px-4 py-2 border border-white/10 rounded-full text-[10px] font-black tracking-widest uppercase">
                Status: Offline
              </div>
            </div>
          </div>
        ) : (
          <>
            <div>
              <p className="text-orange-500 text-[10px] font-black uppercase tracking-[0.5em] mb-4">
                {data?.label === 'Today' ? 'Live Conditions' : `${data?.label} Forecast`}
              </p>
              <h2 className="text-white/40 text-lg font-medium tracking-tight">
                {data?.description}
              </h2>
            </div>

            <div className="flex items-end justify-between">
              <div className="flex items-start">
                <span className="text-[12rem] font-bold tracking-tighter text-white leading-[0.8]">
                  {data?.temp}
                </span>
                <span className="text-4xl font-light text-orange-500 mt-6 ml-2">°C</span>
              </div>

              <div className="relative flex items-center justify-center w-40 h-40">
                <div className="absolute inset-0 bg-white/5 blur-2xl rounded-full animate-pulse" />
                {data?.icon && (
                  <div className="relative z-10 p-6 bg-white/[0.05] border border-white/10 rounded-full backdrop-blur-md shadow-2xl">
                    <img 
                      src={data.icon} 
                      alt={data.description} 
                      className="w-20 h-20 object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                    />
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};