import { describe, it, expect, vi, afterEach, type Mock } from 'vitest';
import { fetchCurrentWeather } from './weather';

vi.stubGlobal('fetch', vi.fn());

describe('fetchCurrentWeather', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should return weather data on success', async () => {
    const mockWeatherData = {
      current: {
        temperature: 25,
        weather_descriptions: ['Sunny'],
      },
    };

    (fetch as Mock).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockWeatherData),
    });

    const data = await fetchCurrentWeather('Cape Town');
    expect(data).toEqual(mockWeatherData);
    expect(fetch).toHaveBeenCalledWith(expect.stringContaining('Cape Town'));
  });

  it('should throw an error on network failure', async () => {
    (fetch as Mock).mockResolvedValue({
      ok: false,
    });

    await expect(fetchCurrentWeather('Cape Town')).rejects.toThrow('Network response was not ok');
  });
});
