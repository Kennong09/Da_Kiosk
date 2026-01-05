import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Printer, FileText, Download, Mail, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const quickPrintItems = [
    { id: 1, name: "Appointment Confirmation", icon: FileText },
    { id: 2, name: "Directions to Department", icon: FileText },
    { id: 3, name: "Building Directory", icon: FileText },
    { id: 4, name: "Today's Schedule", icon: FileText },
];

export default function PrintStation() {
    const [selectedItems, setSelectedItems] = useState([]);
    const [email, setEmail] = useState('');
    const [printing, setPrinting] = useState(false);
    const [printed, setPrinted] = useState(false);

    const toggleItem = (id) => {
        setSelectedItems(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    const handlePrint = () => {
        setPrinting(true);
        setTimeout(() => {
            setPrinting(false);
            setPrinted(true);
            setTimeout(() => {
                setPrinted(false);
                setSelectedItems([]);
            }, 3000);
        }, 2000);
    };

    const handleEmail = () => {
        alert(`Documents will be sent to ${email}`);
        setEmail('');
    };

    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#1B4332] flex items-center justify-center">
                    <Printer className="w-5 h-5 text-[#D4A84B]" />
                </div>
                <div>
                    <h2 className="text-xl font-semibold text-[#1B4332]">Print Station</h2>
                    <p className="text-sm text-gray-500">Print or email documents</p>
                </div>
            </div>

            {/* Quick Print Items */}
            <div className="space-y-2 mb-6">
                <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">Quick Print</h3>
                {quickPrintItems.map((item, index) => {
                    const Icon = item.icon;
                    const isSelected = selectedItems.includes(item.id);
                    return (
                        <motion.button
                            key={item.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            onClick={() => toggleItem(item.id)}
                            className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all
                                ${isSelected 
                                    ? 'border-[#1B4332] bg-[#FEFAE0]' 
                                    : 'border-gray-100 hover:border-gray-200'
                                }`}
                        >
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors
                                ${isSelected ? 'bg-[#1B4332] text-white' : 'bg-gray-100 text-gray-400'}`}>
                                {isSelected ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                            </div>
                            <span className={`font-medium ${isSelected ? 'text-[#1B4332]' : 'text-gray-700'}`}>
                                {item.name}
                            </span>
                        </motion.button>
                    );
                })}
            </div>

            {/* Actions */}
            {selectedItems.length > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-3"
                >
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-sm text-blue-700">
                        {selectedItems.length} document{selectedItems.length > 1 ? 's' : ''} selected
                    </div>

                    {!printed ? (
                        <>
                            <Button
                                onClick={handlePrint}
                                disabled={printing}
                                className="w-full bg-[#1B4332] hover:bg-[#2D6A4F]"
                            >
                                {printing ? (
                                    <>
                                        <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                        >
                                            <Printer className="w-4 h-4 mr-2" />
                                        </motion.div>
                                        Printing...
                                    </>
                                ) : (
                                    <>
                                        <Printer className="w-4 h-4 mr-2" />
                                        Print Now
                                    </>
                                )}
                            </Button>

                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-gray-200" />
                                </div>
                                <div className="relative flex justify-center text-xs">
                                    <span className="bg-white px-2 text-gray-500">or</span>
                                </div>
                            </div>

                            <div className="flex gap-2">
                                <Input
                                    type="email"
                                    placeholder="your@email.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                <Button
                                    onClick={handleEmail}
                                    variant="outline"
                                    disabled={!email}
                                >
                                    <Mail className="w-4 h-4" />
                                </Button>
                            </div>
                        </>
                    ) : (
                        <motion.div
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            className="p-4 bg-green-50 border-2 border-green-200 rounded-xl text-center"
                        >
                            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                                <Check className="w-6 h-6 text-green-600" />
                            </div>
                            <p className="font-semibold text-green-700">Documents Printed!</p>
                            <p className="text-sm text-green-600">Please collect from the printer</p>
                        </motion.div>
                    )}
                </motion.div>
            )}
        </div>
    );
}