

interface HeaderProps {
    locationInfo: {
    name: string;
    region: string;
    country: string;
  };
  searchInput: string;
  handleSearch: (e: React.FormEvent) => void;
  setSearchInput: (value: string) => void;
}

const Header: React.FC<HeaderProps> = ({ locationInfo, searchInput, setSearchInput, handleSearch }) => {
  return (
    <header className="flex flex-col gap-8 mb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <div className="w-2 h-10 bg-orange-500 rounded-full shadow-[0_0_20px_rgba(249,115,22,0.4)]" />
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white uppercase italic">
              {locationInfo.name}
            </h1>
          </div>
          <p className="text-white/30 tracking-[0.4em] uppercase text-[10px] font-black pl-5">
            {locationInfo.region} • {locationInfo.country}
          </p>
        </div>

        <form
          onSubmit={handleSearch}
          className="relative group/search min-w-[320px]"
        >
          <div className="relative flex items-center bg-white/[0.03] border border-white/10 backdrop-blur-2xl rounded-2xl px-5 py-4 focus-within:border-orange-500/50 transition-all duration-500 shadow-2xl">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#f97316"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mr-4"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Change City..."
              className="bg-transparent text-sm font-bold tracking-widest text-white outline-none placeholder:text-white/20 w-full uppercase"
            />
          </div>
        </form>
      </div>
    </header>
  );
};

export default Header
