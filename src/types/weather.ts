export interface WeatherData {
  current_condition: {
    temp_C: string
    temp_F: string
    FeelsLikeC: string
    humidity: string
    windspeedKmph: string
    winddir16Point: string
    pressure: string
    visibility: string
    cloudcover: string
    weatherDesc: { value: string }[]
    weatherIconUrl: { value: string }[]
  }[]
  nearest_area: {
    areaName: { value: string }[]
    country: { value: string }[]
    region: { value: string }[]
  }[]
  weather: {
    date: string
    maxtempC: string
    mintempC: string
    sunrise: string
    sunset: string
    hourly: {
      time: string
      tempC: string
      weatherDesc: { value: string }[]
    }[]
  }[]
}