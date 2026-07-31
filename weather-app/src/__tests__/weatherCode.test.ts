import { describe, expect, it } from 'vitest';
import { getWeatherInfo } from '../lib/weatherCode';
import { isDuplicateLocation } from '../store/locationStore';

describe('weather utilities', () => {
  it('maps known and unknown WMO codes', () => {
    expect(getWeatherInfo(0).kind).toBe('clear');
    expect(getWeatherInfo(99).kind).toBe('storm');
    expect(getWeatherInfo(123).kind).toBe('cloudy');
  });
  it('compares coordinates rounded to two decimals', () => {
    const location = { id: 'a', name: 'A', latitude: 37.5665, longitude: 126.978 };
    expect(isDuplicateLocation([location], { ...location, id: 'b', latitude: 37.568 })).toBe(true);
  });
});
