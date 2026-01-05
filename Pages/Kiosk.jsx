import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import WelcomeHero from '@/components/kiosk/WelcomeHero';
import KioskHeader from '@/components/kiosk/KioskHeader';
import ServicesGrid from '@/components/kiosk/ServicesGrid';
import DepartmentDirectory from '@/components/kiosk/DepartmentDirectory';
import NewsCarousel from '@/components/kiosk/NewsCarousel';
import QuickInfoPanel from '@/components/kiosk/QuickInfoPanel';
import InteractiveMap from '@/components/kiosk/InteractiveMap';
import AppointmentScheduler from '@/components/kiosk/AppointmentScheduler';
import WeatherAlerts from '@/components/kiosk/WeatherAlerts';
import FormsLibrary from '@/components/kiosk/FormsLibrary';
import VideoTutorials from '@/components/kiosk/VideoTutorials';
import QRCodeShare from '@/components/kiosk/QRCodeShare';
import LiveQueue from '@/components/kiosk/LiveQueue';
import StaffDirectory from '@/components/kiosk/StaffDirectory';
import FAQ from '@/components/kiosk/FAQ';
import LoanCalculator from '@/components/kiosk/LoanCalculator';
import EventsCalendar from '@/components/kiosk/EventsCalendar';
import FeedbackWidget from '@/components/kiosk/FeedbackWidget';
import PrintStation from '@/components/kiosk/PrintStation';

const IDLE_TIMEOUT = 120000; // 2 minutes of inactivity

export default function Kiosk() {
    const [showWelcome, setShowWelcome] = useState(true);
    const [lastActivity, setLastActivity] = useState(Date.now());

    // Reset to welcome screen after inactivity
    useEffect(() => {
        const checkIdle = setInterval(() => {
            if (!showWelcome && Date.now() - lastActivity > IDLE_TIMEOUT) {
                setShowWelcome(true);
            }
        }, 10000);

        return () => clearInterval(checkIdle);
    }, [showWelcome, lastActivity]);

    // Track user activity
    const handleActivity = useCallback(() => {
        setLastActivity(Date.now());
    }, []);

    useEffect(() => {
        const events = ['touchstart', 'click', 'scroll', 'mousemove'];
        events.forEach(event => window.addEventListener(event, handleActivity));
        return () => events.forEach(event => window.removeEventListener(event, handleActivity));
    }, [handleActivity]);

    const handleExplore = () => {
        setShowWelcome(false);
        handleActivity();
    };

    const handleBack = () => {
        setShowWelcome(true);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-[#FEFAE0]/30">
            <AnimatePresence mode="wait">
                {showWelcome ? (
                    <motion.div
                        key="welcome"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <WelcomeHero onExplore={handleExplore} />
                    </motion.div>
                ) : (
                    <motion.div
                        key="main"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <KioskHeader onBack={handleBack} showBackButton={true} />
                        
                        <main className="max-w-7xl mx-auto px-8 py-8">
                            {/* News Section */}
                            <motion.section
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="mb-8"
                            >
                                <NewsCarousel />
                            </motion.section>

                            {/* Top Features Row */}
                            <div className="grid lg:grid-cols-2 gap-6 mb-8">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.15 }}
                                >
                                    <LiveQueue />
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.18 }}
                                >
                                    <PrintStation />
                                </motion.div>
                            </div>

                            {/* Main Grid */}
                            <div className="grid lg:grid-cols-3 gap-8">
                                {/* Left Column - 2 columns wide */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="lg:col-span-2 space-y-8"
                                >
                                    <ServicesGrid />
                                    <InteractiveMap />
                                    <StaffDirectory />
                                    <FAQ />
                                    <FormsLibrary />
                                    <VideoTutorials />
                                    <EventsCalendar />
                                </motion.div>

                                {/* Right Sidebar */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="space-y-6"
                                >
                                    <QuickInfoPanel />
                                    <WeatherAlerts />
                                    <LoanCalculator />
                                    <AppointmentScheduler />
                                    <QRCodeShare />
                                </motion.div>
                            </div>

                            {/* Department Directory */}
                            <motion.section
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                                className="mt-8"
                            >
                                <DepartmentDirectory />
                            </motion.section>

                            {/* Footer */}
                            <motion.footer
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                                className="mt-12 pb-8 text-center"
                            >
                                <p className="text-gray-400 text-sm">
                                    This kiosk will reset after 2 minutes of inactivity
                                </p>
                                <p className="text-gray-300 text-xs mt-2">
                                    © 2024 Department of Agriculture. All rights reserved.
                                </p>
                            </motion.footer>

                            {/* Floating Feedback Widget */}
                            <FeedbackWidget />
                        </main>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}