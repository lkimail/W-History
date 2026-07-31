export interface Location { id:string; name:string; admin1?:string; country?:string; latitude:number; longitude:number }
export interface CurrentWeather { time:string; temperature_2m:number; apparent_temperature:number; relative_humidity_2m:number; precipitation:number; weather_code:number; wind_speed_10m:number; is_day:number }
export interface HourlyWeather { time:string[]; temperature_2m:number[]; weather_code:number[]; precipitation_probability:(number|null)[]; is_day:number[] }
export interface DailyWeather { time:string[]; weather_code:number[]; temperature_2m_max:number[]; temperature_2m_min:number[]; precipitation_sum:(number|null)[]; precipitation_probability_max:(number|null)[]; sunrise:(string|null)[]; sunset:(string|null)[]; uv_index_max:(number|null)[] }
export interface WeatherResponse { latitude:number; longitude:number; timezone:string; utc_offset_seconds:number; current:CurrentWeather; hourly:HourlyWeather; daily:DailyWeather }
export interface GeocodingResponse { results?: Array<{id:number;name:string;admin1?:string;country?:string;latitude:number;longitude:number}> }
