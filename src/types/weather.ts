export interface WeatherData {
  id: string;
  temp: number;
  description: string;
  label: string;
  date: string;
  isCurrent?: boolean;
}

export interface WeatherState {
  current: WeatherData | null;
  timeline: WeatherData[];
  loading: boolean;
  error: string | null;
}