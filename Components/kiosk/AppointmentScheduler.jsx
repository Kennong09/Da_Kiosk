import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, User, Mail, Phone, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const services = [
    "Farm Loan Consultation",
    "Crop Insurance Review",
    "Permit Application",
    "Soil Testing Request",
    "Organic Certification",
    "General Inquiry"
];

const timeSlots = [
    "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", 
    "11:30 AM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM", 
    "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM"
];

export default function AppointmentScheduler() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        service: '',
        date: '',
        time: '',
        name: '',
        email: '',
        phone: '',
        notes: ''
    });
    const [showConfirmation, setShowConfirmation] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setShowConfirmation(true);
    };

    const resetForm = () => {
        setFormData({
            service: '', date: '', time: '', name: '', email: '', phone: '', notes: ''
        });
        setStep(1);
        setShowConfirmation(false);
    };

    if (showConfirmation) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 text-center"
            >
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring" }}
                    className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                    <CheckCircle2 className="w-10 h-10 text-green-600" />
                </motion.div>
                
                <h3 className="text-2xl font-semibold text-[#1B4332] mb-3">
                    Appointment Scheduled!
                </h3>
                <p className="text-gray-600 mb-6">
                    A confirmation has been sent to <strong>{formData.email}</strong>
                </p>

                <div className="bg-[#FEFAE0] rounded-2xl p-6 mb-6 text-left">
                    <h4 className="font-semibold text-[#1B4332] mb-4">Appointment Details:</h4>
                    <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                            <span className="text-gray-500">Service:</span>
                            <span className="font-medium text-[#1B4332]">{formData.service}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Date:</span>
                            <span className="font-medium text-[#1B4332]">{formData.date}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Time:</span>
                            <span className="font-medium text-[#1B4332]">{formData.time}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Name:</span>
                            <span className="font-medium text-[#1B4332]">{formData.name}</span>
                        </div>
                    </div>
                </div>

                <Button 
                    onClick={resetForm}
                    className="bg-[#1B4332] hover:bg-[#2D6A4F] text-white px-8"
                >
                    Schedule Another
                </Button>
            </motion.div>
        );
    }

    return (
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#1B4332] flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-[#D4A84B]" />
                </div>
                <div>
                    <h2 className="text-xl font-semibold text-[#1B4332]">Schedule Appointment</h2>
                    <p className="text-sm text-gray-500">Book a meeting with our staff</p>
                </div>
            </div>

            {/* Progress Steps */}
            <div className="flex items-center gap-2 mb-8">
                {[1, 2, 3].map((num) => (
                    <React.Fragment key={num}>
                        <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-semibold transition-all
                            ${step >= num ? 'bg-[#1B4332] text-white' : 'bg-gray-200 text-gray-400'}`}>
                            {num}
                        </div>
                        {num < 3 && (
                            <div className={`h-1 flex-1 rounded transition-all ${step > num ? 'bg-[#1B4332]' : 'bg-gray-200'}`} />
                        )}
                    </React.Fragment>
                ))}
            </div>

            <form onSubmit={handleSubmit}>
                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-4"
                        >
                            <div>
                                <Label htmlFor="service">Select Service</Label>
                                <Select value={formData.service} onValueChange={(val) => setFormData({...formData, service: val})}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Choose a service..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {services.map(service => (
                                            <SelectItem key={service} value={service}>{service}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <Button 
                                type="button" 
                                onClick={() => setStep(2)} 
                                disabled={!formData.service}
                                className="w-full bg-[#1B4332] hover:bg-[#2D6A4F]"
                            >
                                Next <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-4"
                        >
                            <div>
                                <Label htmlFor="date">Select Date</Label>
                                <Input 
                                    id="date"
                                    type="date" 
                                    value={formData.date}
                                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                                    min={new Date().toISOString().split('T')[0]}
                                />
                            </div>
                            <div>
                                <Label htmlFor="time">Select Time</Label>
                                <Select value={formData.time} onValueChange={(val) => setFormData({...formData, time: val})}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Choose a time..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {timeSlots.map(time => (
                                            <SelectItem key={time} value={time}>{time}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="flex gap-2">
                                <Button 
                                    type="button" 
                                    onClick={() => setStep(1)}
                                    variant="outline"
                                    className="flex-1"
                                >
                                    Back
                                </Button>
                                <Button 
                                    type="button" 
                                    onClick={() => setStep(3)} 
                                    disabled={!formData.date || !formData.time}
                                    className="flex-1 bg-[#1B4332] hover:bg-[#2D6A4F]"
                                >
                                    Next <ArrowRight className="w-4 h-4 ml-2" />
                                </Button>
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-4"
                        >
                            <div>
                                <Label htmlFor="name">Full Name</Label>
                                <Input 
                                    id="name"
                                    placeholder="John Smith"
                                    value={formData.name}
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    required
                                />
                            </div>
                            <div>
                                <Label htmlFor="email">Email</Label>
                                <Input 
                                    id="email"
                                    type="email"
                                    placeholder="john@example.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    required
                                />
                            </div>
                            <div>
                                <Label htmlFor="phone">Phone</Label>
                                <Input 
                                    id="phone"
                                    type="tel"
                                    placeholder="(555) 123-4567"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                    required
                                />
                            </div>
                            <div className="flex gap-2">
                                <Button 
                                    type="button" 
                                    onClick={() => setStep(2)}
                                    variant="outline"
                                    className="flex-1"
                                >
                                    Back
                                </Button>
                                <Button 
                                    type="submit"
                                    disabled={!formData.name || !formData.email || !formData.phone}
                                    className="flex-1 bg-green-600 hover:bg-green-700"
                                >
                                    <CheckCircle2 className="w-4 h-4 mr-2" />
                                    Confirm
                                </Button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </form>
        </div>
    );
}