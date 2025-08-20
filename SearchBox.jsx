import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';
import { useState } from 'react';

export default function SearchBox({ updateInfo }) {
  let [city, setCity] = useState('');
  let [error, setError] = useState(false);
  let API_URL = 'https://api.openweathermap.org/data/2.5/weather';
  let API_KEY = '699962d4e1096d0388254ace510a567e';

  let getWeatherInfo = async () => {
    let response = await fetch(
      `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
    );
    let jsonResponse = await response.json();

    if (jsonResponse.cod === '404') {
      setError(true);
      return {
        city: '',
        temp: 'N/A',
        tempMin: 'N/A',
        tempMax: 'N/A',
        humidity: 'N/A',
        feelslike: 'N/A',
        weather: 'N/A',
      };
    }

    setError(false); // ✅ reset error when valid city found

    return {
      city: city,
      temp: jsonResponse.main.temp,
      tempMin: jsonResponse.main.temp_min,
      tempMax: jsonResponse.main.temp_max,
      humidity: jsonResponse.main.humidity,
      feelslike: jsonResponse.main.feels_like,
      weather: jsonResponse.weather[0].description,
    };
  };

  let handleChange = (evt) => {
    setCity(evt.target.value);
  };

  let handleSubmit = async (evt) => {
    try {
      evt.preventDefault();
      console.log(`Searching for weather in: ${city}`);
      setCity('');
      let newInfo = await getWeatherInfo();
      updateInfo(newInfo);
    } catch (err) {
      setError(true);
    }
  };

  return (
    <div className="SearchBox">
      <form onSubmit={handleSubmit}>
        <TextField
          id="city"
          label="City Name"
          variant="outlined"
          required
          value={city}
          onChange={handleChange}
        />
        <br />
        <br />
        <Button variant="contained" type="submit">
          Search
        </Button>
        {error && (
          <div className="error">
            <p>City not found. Please try again.</p>
          </div>
        )}
      </form>
    </div>
  );
}
