import React, { useEffect, useState } from "react";
import { Col, Row } from "antd";
import { Search } from "lucide-react";

// Weather Icons
import clear from "../assets/clear.png";
import drizzle from "../assets/drizzle.png";
import mist from "../assets/mist.png";
import snow from "../assets/snow.png";
import rain from "../assets/rain.png";
import humidity from "../assets/humidity.png";
import wind from "../assets/wind.png";

const Index = () => {
    const API_key = "36cef1ae3397f186b28798d619aa982e";
    const [weather, setWeather] = useState(null);
    const [city, setCity] = useState("faisalabad");
    const [search, setSearch] = useState("");

    // ✅ Function to get correct weather icon
    const getWeatherIcon = (main) => {
        switch (main.toLowerCase()) {
            case "clear":
                return clear;
            case "drizzle":
                return drizzle;
            case "mist":
                return mist;
            case "snow":
                return snow;
            case "rain":
                return rain;
            default:
                return clear; // fallback icon
        }
    };

    async function fetchWeather() {
        try {
            const response = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?units=metric&q=${city}&appid=${API_key}`
            );
            const data = await response.json();
            if (data.cod === 200) {
                setWeather(data);
            } else {
                setWeather(null);
                alert("City not found!");
            }
        } catch (err) {
            console.error(err);
        }
    }

    useEffect(() => {
        fetchWeather();
    }, [city]);

    return (
        <div className="bg-black min-h-[90vh] flex justify-center items-center px-4">
            <div className="mx-auto w-96 min-h-96 max-w-md sm:max-w-lg lg:max-w-xl bg-gradient-to-r from-cyan-500 to-blue-500 rounded-3xl p-6 sm:p-8 text-center shadow-xl">

                {/* Search Bar */}
                <div className="flex justify-center items-center gap-2 mb-6">
                    <input
                        type="search"
                        spellCheck="false"
                        placeholder="Enter City Name"
                        onChange={(e) => setSearch(e.target.value)}
                        className="flex-1 rounded-full bg-white px-4 py-2 text-sm sm:text-base text-black placeholder-gray-600 focus:outline-none"
                    />
                    <button
                        className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-white rounded-full text-black hover:bg-gray-200 transition"
                        onClick={() => setCity(search || "faisalabad")}
                    >
                        <Search size={18} strokeWidth={2} />
                    </button>
                </div>

                {/* Weather Info */}
                {weather ? (
                    <div className="flex flex-col justify-center items-center text-white gap-3">
                        {/* ✅ Dynamic Weather Icon */}
                        <img
                            src={getWeatherIcon(weather.weather[0].main)}
                            alt="Weather Icon"
                            className="w-28 h-28 sm:w-40 sm:h-40"
                        />
                        <p className="text-4xl sm:text-6xl font-bold">
                            {Math.round(weather.main.temp)}°C
                        </p>
                        <p className="text-lg sm:text-2xl">In {weather.name}</p>

                        {/* Stats Row */}
                        <Row gutter={[16, 16]} className="mt-4 w-full">
                            <Col xs={24} sm={12}>
                                <div className="flex items-center gap-2 justify-center">
                                    <img src={humidity} alt="Humidity" className="w-6 h-6" />
                                    <p className="text-base sm:text-lg">Humidity</p>
                                </div>
                                <p className="text-base sm:text-lg font-semibold">
                                    {weather.main.humidity}%
                                </p>
                            </Col>
                            <Col xs={24} sm={12}>
                                <div className="flex items-center gap-2 justify-center">
                                    <img src={wind} alt="Wind" className="w-6 h-6" />
                                    <p className="text-base sm:text-lg">Wind Speed</p>
                                </div>
                                <p className="text-base sm:text-lg font-semibold">
                                    {weather.wind.speed} km/h
                                </p>
                            </Col>
                        </Row>
                    </div>
                ) : (
                    <p className="text-white">Loading...</p>
                )}
            </div>
        </div>
    );
};

export default Index;
