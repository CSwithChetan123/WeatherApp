import { WeatherInfo } from "./WeatherInfo";
import { InfoBox } from "./InfoBox";
import { useState } from "react";
function WeatherAapp() {

    const [weatherInfo, setWeatherInfo] = useState({
        city: "Bangalore",
        temp: 45.4,
        tempMax: 34.2,
        tempMin: 24,
        feelsLike: 89,
        weather: "good"
    });

    let updateInfo = (result) => {
        setWeatherInfo(result);
    }
    return (
        <>
            <div style={{ textAlign: "center" }}>
                <h1>WeatherApp by Chetan Thapa</h1>
                <WeatherInfo updateInfo={updateInfo} />
                <InfoBox info={weatherInfo} />


            </div>

        </>
    )
}
export { WeatherAapp };