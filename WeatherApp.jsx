import SearchBox from './SearchBox';
import InfoBox from './InfoBox';
import { useState } from 'react';

export default function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState({
    city: 'Delhi',
    feelslike: 38.89,
    humidity: 56,
    temp: 33.32,
    tempMax: 33.32,
    tempMin: 33.32,
    weather: 'overcast clouds',
  });

  let updateInfo = (newInfo) => {
    setWeatherInfo(newInfo);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '20px' }}>
      <h1>Weather App by Shakti </h1>
      <SearchBox updateInfo={updateInfo} />
      <br />
      <InfoBox info={weatherInfo} />
    </div>
  );
}
