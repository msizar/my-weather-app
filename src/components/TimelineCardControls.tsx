export const TimelineControls = ({ items, selectedId, onSelect }: any) => (
  <div className="bg-[#0A0A0A] rounded-[2rem] border border-white/5 p-6 md:p-8 w-full overflow-hidden">
    <div className="flex justify-between items-center mb-6 px-2">
      <h3 className="text-white text-xs uppercase tracking-[0.2em] font-bold">7-Day Trajectory</h3>
    </div>
    
    <div className="flex gap-2 overflow-x-auto hide-scroll pb-4">
      {items.map((item: any) => {
        const isActive = selectedId === item.id;
        
        return (
          <button
            key={item.id}
            onClick={() => onSelect(item)}
            className={`flex-1 min-w-[100px] group flex flex-col items-center gap-4 py-4 rounded-2xl transition-all duration-300 relative ${
              isActive ? 'bg-white/10' : 'hover:bg-white/5'
            }`}
          >
            {/* Day Label */}
            <span className={`text-[11px] font-bold uppercase tracking-widest ${isActive ? 'text-white' : 'text-white'}`}>
              {item.label}
            </span>

            {/* Custom Temperature Bar / Node */}
            <div className="h-16 w-1 bg-white/5 rounded-full relative flex items-center justify-center">
              <div 
                className={`absolute w-3 h-3 rounded-full transition-all duration-500 shadow-[0_0_15px_rgba(255,255,255,0.5)] ${
                  isActive ? 'bg-white scale-125' : 'bg-white/20 group-hover:bg-white/40'
                }`}
                // Visual trick: position the dot based on temperature (simulating a chart)
                style={{ bottom: `${(item.temp - 15) * 5}%` }} 
              />
            </div>

            {/* Temperature */}
            <span className={`text-lg font-mono ${isActive ? 'text-white' : 'text-white/60'}`}>
              {item.temp}°
            </span>
          </button>
        );
      })}
    </div>
  </div>
);