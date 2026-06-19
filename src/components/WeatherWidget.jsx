import React, { useEffect, useState } from 'react';
import { Cloud, CloudRain, Sun, Droplets, Thermometer, Wind } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const WeatherWidget = () => {
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [locationName, setLocationName] = useState('Local Garden');
    const { t } = useTranslation();

    // Default to London if permission denied
    const defaultLocation = { lat: 51.5074, long: -0.1278 };

    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    fetchWeather(position.coords.latitude, position.coords.longitude);
                },
                (err) => {
                    console.warn("Geolocation denied, using default.");
                    fetchWeather(defaultLocation.lat, defaultLocation.long);
                }
            );
        } else {
            fetchWeather(defaultLocation.lat, defaultLocation.long);
        }
    }, []);

    const fetchWeather = async (lat, long) => {
        try {
            const response = await fetch(
                `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=auto`
            );
            const data = await response.json();
            setWeather(data);
            setLoading(false);
        } catch (err) {
            setError("Failed to load forecast");
            setLoading(false);
        }
    };

    const getWeatherIcon = (code) => {
        if (code <= 3) return <Sun className="w-10 h-10 text-yellow-500" />;
        if (code <= 69) return <CloudRain className="w-10 h-10 text-blue-500" />;
        return <Cloud className="w-10 h-10 text-gray-400" />;
    };

    const getGardeningTip = (data) => {
        const { precipitation, temperature_2m } = data.current;
        if (precipitation > 0) return t('tip_rain');
        if (temperature_2m > 25) return t('tip_hot');
        if (temperature_2m < 5) return t('tip_frost');
        return t('tip_good');
    };

    if (loading) return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 animate-pulse h-48 flex items-center justify-center">
            <span className="text-gray-400">{t('weather_loading')}</span>
        </div>
    );

    if (error || !weather) return null;

    const current = weather.current;

    return (
        <div className="bg-gradient-to-br from-eco-green-50 to-white rounded-3xl p-6 shadow-sm border border-eco-green-100 mb-8 relative overflow-hidden">
            <div className="flex flex-col md:flex-row items-center justify-between relative z-10">

                {/* Left: Weather Info */}
                <div className="flex items-center space-x-6">
                    <div className="bg-white p-4 rounded-2xl shadow-sm">
                        {getWeatherIcon(current.weather_code)}
                    </div>
                    <div>
                        <h3 className="text-gray-500 text-sm font-semibold uppercase tracking-wider mb-1">{t('weather_conditions')}</h3>
                        <div className="flex items-baseline space-x-2">
                            <span className="text-4xl font-bold text-gray-900">{Math.round(current.temperature_2m)}°C</span>
                            <span className="text-sm text-gray-500">Wind: {current.wind_speed_10m} km/h</span>
                        </div>
                    </div>
                </div>

                {/* Right: Gardening Tip */}
                <div className="mt-6 md:mt-0 md:text-right max-w-md bg-white/60 p-4 rounded-xl backdrop-blur-sm">
                    <div className="flex items-center md:justify-end space-x-2 mb-1 text-eco-green-700">
                        <Droplets className="w-4 h-4" />
                        <span className="font-bold text-sm">{t('gardening_tip')}</span>
                    </div>
                    <p className="text-gray-700 font-medium">
                        {getGardeningTip(weather)}
                    </p>
                </div>
            </div>

            {/* Decorative Background Icon */}
            <Sun className="absolute -right-8 -top-8 w-48 h-48 text-yellow-100 opacity-50 z-0 pointer-events-none" />
        </div>
    );
};

export default WeatherWidget;
