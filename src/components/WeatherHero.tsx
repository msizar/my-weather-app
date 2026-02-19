import type { WeatherData } from '../types/weather';
import { motion } from 'framer-motion';

const weatherGradients: { [key: string]: string } = {
  'Sunny': 'from-orange-400 to-yellow-300',
  'Partly cloudy': 'from-blue-400 to-gray-300',
  'Cloudy': 'from-gray-500 to-gray-400',
  'Overcast': 'from-gray-700 to-gray-500',
  'Mist': 'from-blue-200 to-gray-300',
  'Patchy rain possible': 'from-blue-400 to-indigo-500',
  'Thundery outbreaks possible': 'from-purple-600 to-yellow-500',
  'Default': 'from-blue-500 to-indigo-600',
};

const getGradient = (description: string) => {
  const key = Object.keys(weatherGradients).find(k => description.toLowerCase().includes(k.toLowerCase())) || 'Default';
  return weatherGradients[key];
};

export const WeatherHero = ({ data }: { data: WeatherData }) => {
  const gradient = getGradient(data.description);

  return (
    <motion.div 
      key={data.id}
      className={`h-full rounded-[2rem] p-8 flex flex-col justify-between relative overflow-hidden text-white border border-white/10 bg-gradient-to-br ${gradient}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="absolute inset-0 bg-black/20" />
      <div className="absolute top-0 left-0 w-1/2 h-full bg-white/5 backdrop-blur-sm" style={{ clipPath: 'polygon(0 0, 100% 0, 20% 100%, 0% 100%)' }} />

      <div className="relative z-10">
        <h2 className="text-xl font-bold tracking-widest uppercase">{data.label}</h2>
        <p className="text-sm opacity-60">{data.date}</p>
      </div>
      
      <div className="relative z-10 text-right">
        <span className="text-8xl font-extrabold tracking-tighter -mr-2">
          {data.temp}°
        </span>
        <p className="opacity-80 -mt-2">{data.description}</p>
      </div>
    </motion.div>
  );
};
