import type { WeatherData } from '../types/weather';
import { motion } from 'framer-motion';

const TimelineCard = ({ 
  item, 
  isSelected, 
  onSelect 
}: { 
  item: WeatherData, 
  isSelected: boolean, 
  onSelect: () => void 
}) => {
  return (
    <motion.div
      onClick={onSelect}
      className={`cursor-pointer rounded-2xl p-4 text-center transition-colors duration-300 relative ${
        isSelected ? 'bg-white/20' : 'bg-[#0A0A0A] hover:bg-white/5'
      }`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <p className="text-xs uppercase tracking-widest text-white">{item.label}</p>
      <p className="text-3xl font-semibold text-white my-1">{item.temp}°</p>
      <p className="text-xs text-white truncate">{item.description}</p>
      {isSelected && (
        <motion.div
          layoutId="selected-indicator"
          className="absolute -bottom-2 left-0 right-0 h-1 bg-orange-500 rounded-full"
        />
      )}
    </motion.div>
  );
};

export const TimelineControls = ({ 
  items, 
  selectedId, 
  onSelect 
}: { 
  items: WeatherData[], 
  selectedId: string | undefined, 
  onSelect: (item: WeatherData) => void 
}) => {
  return (
    <div className="bg-[#0A0A0A] p-4 rounded-[2rem] border border-white/5">
      <div className="grid grid-cols-4 md:grid-cols-7 gap-3">
        {items.map(item => (
          <TimelineCard 
            key={item.id}
            item={item}
            isSelected={item.id === selectedId}
            onSelect={() => onSelect(item)}
          />
        ))}
      </div>
    </div>
  );
};
