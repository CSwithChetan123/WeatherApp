import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';
import "./WeatherInfo.css";
import { InfoBox } from './InfoBox';
function WeatherInfo({ updateInfo }) {

    let [city, setCity] = useState("");
    let [error, setError] = useState(false);

    let API_URL = "https://api.openweathermap.org/data/2.5/weather";
    let API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

    let fetchWeatherInfo = async () => {
        let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let jsonResponse = await response.json();
        console.log(jsonResponse);

        let result = {
            city: city,
            temp: jsonResponse.main.temp,
            tempMax: jsonResponse.main.temp_max,
            tempMin: jsonResponse.main.temp_min,
            feelsLike: jsonResponse.main.feels_like,
            weather: jsonResponse.weather[0].description

        }
        console.log(result);
        return result;

    }

    let eventChange = (event) => {
        setCity(event.target.value);
    }

    let handleClick = async (event) => {
        event.preventDefault();
        console.log(city);
        try {
            let newInfo = await fetchWeatherInfo();
            updateInfo(newInfo);
        } catch (error) {
            setError(true);
        }
        setCity("");
    }
    return (
        <>
            <div className="WeatherInfo">
                <form onSubmit={handleClick}>
                    <TextField id="city" label="City Name" value={city} onChange={eventChange} variant="outlined" required />
                    <br /><br />
                    <Button variant="contained" type="submit">Search</Button>

                    {error && <p style={{ color: "red" }}>City Not Found</p>}

                </form>

            </div><br /><br />

        </>
    )
}

export { WeatherInfo };