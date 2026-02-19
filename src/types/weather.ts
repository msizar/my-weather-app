export interface WeatherData {
  id: string;
  temp: number;
  description: string;
  label: string;
  date: string;
  isCurrent?: boolean;
  icon: string;
  metrics?: {
    wind: number;
    humidity: number;
    uv: number;
    feelslike: number;
    pressure: number;
    visibility: number;
  }
}

export interface WeatherState {
  current: WeatherData | null;
  timeline: WeatherData[];
  loading: boolean;
  error: string | null;
}