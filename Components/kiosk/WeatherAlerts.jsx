import React from 'react';
import { motion } from 'framer-motion';
import { Cloud, CloudRain, Sun, Wind, AlertTriangle, Thermometer, Droplets } from 'lucide-react';

const weatherData = {
    current: {
        temp: 72,
        condition: "Partly Cloudy",
        humidity: 65,
        wind: 12,
        icon: Cloud
    },
    forecast: [
        { day: "Today", high: 75, low: 62, condition: "Partly Cloudy", icon: Cloud },
        { day: "Tomorrow", high: 78, low: 65, condition: "Sunny", icon: Sun },
        { day: "Wed", high: 68, low: 58, condition: "Rainy", icon: CloudRain },
        { day: "Thu", high: 70, low: 60, condition: "Cloudy", icon: Cloud },
    ],
    alerts: [
        {
            type: "Frost Warning",
            severity: "moderate",
            message: "Frost expected tonight. Protect sensitive crops.",
            icon: AlertTriangle,
            color: "bg-yellow-50 border-yellow-300 text-yellow-800"
        }
    ]
};

export default function WeatherAlerts() {
    const CurrentIcon = weatherData.current.icon;

    return (
        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
            {/* Current Weather */}
            <div className="bg-gradient-to-br from-sky-500 to-blue-600 p-6 text-white">
                <div className="flex items-start justify-between mb-4">
                    <div>
                        <p className="text-sm opacity-90 mb-1">Current Weather</p>
                        <h3 className="text-4xl font-bold">{weatherData.current.temp}°F</h3>
                        <p className="text-sm opacity-90 mt-1">{weatherData.current.condition}</p>
                    </div>
                    <CurrentIcon className="w-16 h-16 opacity-80" strokeWidth={1.5} />
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2 bg-white/10 rounded-lg p-2">
                        <Droplets className="w-4 h-4" />
                        <span>Humidity: {weatherData.current.humidity}%</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white/10 rounded-lg p-2">
                        <Wind className="w-4 h-4" />
                        <span>Wind: {weatherData.current.wind} mph</span>
                    </div>
                </div>
            </div>

            {/* Forecast */}
            <div className="p-6 border-b border-gray-100">
                <h4 className="text-sm font-semibold text-gray-500 uppercase mb-4">5-Day Forecast</h4>
                <div className="grid grid-cols-4 gap-3">
                    {weatherData.forecast.map((day, index) => {
                        const DayIcon = day.icon;
                        return (
                            <motion.div
                                key={day.day}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
                            >
                                <p className="text-xs font-medium text-gray-500 mb-2">{day.day}</p>
                                <DayIcon className="w-8 h-8 mx-auto mb-2 text-sky-500" strokeWidth={1.5} />
                                <div className="flex items-center justify-center gap-1 text-sm">
                                    <span className="font-semibold text-[#1B4332]">{day.high}°</span>
                                    <span className="text-gray-400">/</span>
                                    <span className="text-gray-500">{day.low}°</span>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* Agricultural Alerts */}
            {weatherData.alerts.length > 0 && (
                <div className="p-6">
                    <h4 className="text-sm font-semibold text-gray-500 uppercase mb-3">Agricultural Alerts</h4>
                    {weatherData.alerts.map((alert, index) => {
                        const AlertIcon = alert.icon;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                className={`flex items-start gap-3 p-4 rounded-xl border-2 ${alert.color}`}
                            >
                                <AlertIcon className="w-5 h-5 flex-shrink-0 mt-0.5" />
                                <div>
                                    <h5 className="font-semibold mb-1">{alert.type}</h5>
                                    <p className="text-sm">{alert.message}</p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}