import React from 'react';
import { motion } from 'framer-motion';
import { QrCode, Smartphone, Mail } from 'lucide-react';

export default function QRCodeShare() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-br from-[#1B4332] to-[#2D6A4F] rounded-3xl p-6 text-white"
        >
            <div className="flex items-start gap-4">
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-3">
                        <Smartphone className="w-5 h-5 text-[#D4A84B]" />
                        <h3 className="font-semibold">Continue on Your Phone</h3>
                    </div>
                    <p className="text-white/80 text-sm mb-4 leading-relaxed">
                        Scan this QR code to access our mobile portal, save forms, 
                        and track your applications on the go.
                    </p>
                    <div className="flex gap-2">
                        <button className="px-4 py-2 bg-[#D4A84B] text-[#1B4332] font-medium text-sm rounded-lg 
                                         hover:bg-[#E5BA5C] transition-colors flex items-center gap-2">
                            <Mail className="w-4 h-4" />
                            Email Link
                        </button>
                    </div>
                </div>
                
                {/* QR Code Placeholder */}
                <div className="w-32 h-32 bg-white rounded-xl p-3 flex items-center justify-center flex-shrink-0">
                    <div className="w-full h-full bg-gray-900 rounded-lg flex items-center justify-center">
                        <QrCode className="w-16 h-16 text-white" strokeWidth={1} />
                    </div>
                </div>
            </div>
        </motion.div>
    );
}