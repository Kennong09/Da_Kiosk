import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, Globe, Clock, AlertCircle, HelpCircle } from 'lucide-react';

const quickLinks = [
    { icon: Phone, label: "Main Line", value: "(555) 123-4500", color: "bg-blue-50 text-blue-600" },
    { icon: Mail, label: "Email", value: "info@agriculture.gov", color: "bg-purple-50 text-purple-600" },
    { icon: Globe, label: "Website", value: "www.agriculture.gov", color: "bg-green-50 text-green-600" },
    { icon: Clock, label: "Hours", value: "Mon-Fri 8AM-5PM", color: "bg-amber-50 text-amber-600" },
];

export default function QuickInfoPanel() {
    return (
        <div className="space-y-6">
            {/* Contact Info */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100"
            >
                <h3 className="text-lg font-semibold text-[#1B4332] mb-4">Quick Contact</h3>
                <div className="grid grid-cols-2 gap-3">
                    {quickLinks.map((item, index) => (
                        <motion.div
                            key={item.label}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className="p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer"
                        >
                            <div className={`w-10 h-10 rounded-lg ${item.color} flex items-center justify-center mb-3`}>
                                <item.icon className="w-5 h-5" />
                            </div>
                            <p className="text-xs text-gray-500 mb-1">{item.label}</p>
                            <p className="text-sm font-medium text-[#1B4332]">{item.value}</p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Emergency Notice */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-br from-[#1B4332] to-[#2D6A4F] rounded-3xl p-6 text-white"
            >
                <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                        <AlertCircle className="w-6 h-6 text-[#D4A84B]" />
                    </div>
                    <div>
                        <h3 className="font-semibold mb-2">Need Assistance?</h3>
                        <p className="text-white/70 text-sm leading-relaxed mb-4">
                            Our staff is here to help. Visit the Information Desk on the 1st Floor 
                            or press the Help button below.
                        </p>
                        <button className="px-5 py-2.5 bg-[#D4A84B] text-[#1B4332] font-semibold text-sm 
                                         rounded-full hover:bg-[#E5BA5C] transition-colors inline-flex items-center gap-2">
                            <HelpCircle className="w-4 h-4" />
                            Request Help
                        </button>
                    </div>
                </div>
            </motion.div>

            {/* Building Hours */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-[#FEFAE0] rounded-3xl p-6 border border-[#D4A84B]/20"
            >
                <h3 className="font-semibold text-[#1B4332] mb-4 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-[#D4A84B]" />
                    Building Hours
                </h3>
                <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                        <span className="text-gray-600">Monday - Friday</span>
                        <span className="font-medium text-[#1B4332]">8:00 AM - 5:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-600">Saturday</span>
                        <span className="font-medium text-[#1B4332]">9:00 AM - 1:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-600">Sunday</span>
                        <span className="font-medium text-gray-400">Closed</span>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}