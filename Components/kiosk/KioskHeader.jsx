import React, { useState, useEffect } from 'react';
import { Wheat, Home, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import LanguageSelector from './LanguageSelector';
import AccessibilityPanel from './AccessibilityPanel';

export default function KioskHeader({ onBack, showBackButton = false }) {
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = (date) => {
        return date.toLocaleTimeString('en-US', { 
            hour: 'numeric', 
            minute: '2-digit',
            hour12: true 
        });
    };

    const formatDate = (date) => {
        return date.toLocaleDateString('en-US', { 
            weekday: 'long',
            month: 'long', 
            day: 'numeric',
            year: 'numeric'
        });
    };

    return (
        <motion.header
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100"
        >
            <div className="max-w-7xl mx-auto px-8 py-4">
                <div className="flex items-center justify-between">
                    {/* Left - Back/Home */}
                    <div className="w-48">
                        {showBackButton && (
                            <button
                                onClick={onBack}
                                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 
                                         hover:bg-gray-200 transition-colors text-gray-700"
                            >
                                <ArrowLeft className="w-4 h-4" />
                                <span className="font-medium">Back</span>
                            </button>
                        )}
                    </div>

                    {/* Center - Logo */}
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#1B4332] flex items-center justify-center">
                            <Wheat className="w-5 h-5 text-[#D4A84B]" />
                        </div>
                        <div>
                            <h1 className="font-semibold text-[#1B4332] text-lg leading-tight">
                                Department of Agriculture
                            </h1>
                            <p className="text-xs text-gray-500">Visitor Information Kiosk</p>
                        </div>
                    </div>

                    {/* Right - Time, Language & Accessibility */}
                    <div className="flex items-center gap-3">
                        <div className="text-right">
                            <p className="text-lg font-semibold text-[#1B4332]">{formatTime(currentTime)}</p>
                            <p className="text-xs text-gray-500">{formatDate(currentTime)}</p>
                        </div>
                        <AccessibilityPanel />
                        <LanguageSelector />
                    </div>
                </div>
            </div>
        </motion.header>
    );
}