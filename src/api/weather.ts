const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

const BASE_URL = 'http://api.weatherstack.com';

export const fetchCurrentWeather = async (city: string = "Cape Town") => {
  const response = await fetch(`${BASE_URL}/current?access_key=${API_KEY}&query=${'Cape Town'}`);
  if (!response.ok) throw new Error('Network response was not ok');
  
  const data = await response.json();
  if (data.error) throw new Error(data.error.info);
  
  return data;
};