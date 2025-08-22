const axios = require('axios');
const WEATHER_API_KEY = process.env.WEATHER_API_KEY;

const getWeather = async (location) => {
  const url = `http://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${WEATHER_API_KEY}&units=metric`;
  const res = await axios.get(url);
  const data = res.data;
  return {
    temp: data.main.temp,
    description: data.weather[0].main
  };
};

module.exports = getWeather;
