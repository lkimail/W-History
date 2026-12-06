import { describe, expect, it, vi } from 'vitest';
import { dateInTimezone, findTodayIndex, getPastDayData, sliceNext24Hours } from '../lib/dateIndex';
import fixture from './fixtures/response.json';
import type { WeatherResponse } from '../types/weather';

const response = fixture as WeatherResponse;
for (let day = 28; day <= 37; day += 1) {
  for (let hour = 0; hour < 24; hour += 1) {
    const value = new Date(Date.UTC(2026, 6, day, hour)).toISOString().slice(0, 13) + ':00';
    response.hourly.time.push(value);
    response.hourly.temperature_2m.push(20 + hour / 2);
    response.hourly.weather_code.push(0);
    response.hourly.precipitation_probability.push(0);
    response.hourly.is_day.push(hour >= 6 && hour < 20 ? 1 : 0);
  }
}

describe('date indexing', () => {
  it('finds today in the API timezone', () => {
    const now = new Date('2026-07-30T15:30:00Z');
    expect(dateInTimezone('Asia/Seoul', now)).toBe('2026-07-31');
    expect(findTodayIndex(response.daily.time, 'Asia/Seoul', now)).toBe(3);
  });
  it('returns yesterday data', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-07-30T15:30:00Z'));
    try { expect(getPastDayData(response, 1)?.date).toBe('2026-07-30'); }
    finally { vi.useRealTimers(); }
  });
  it('returns the next 24 full hours', () => {
    const hourly = sliceNext24Hours(response.hourly, '2026-07-31T10:22');
    expect(hourly.time).toHaveLength(24);
    expect(hourly.time[0]).toBe('2026-07-31T11:00');
  });
});
