import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calculator, DollarSign, Percent, Calendar, TrendingUp } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';

export default function LoanCalculator() {
    const [loanAmount, setLoanAmount] = useState(50000);
    const [interestRate, setInterestRate] = useState(4.5);
    const [loanTerm, setLoanTerm] = useState(10);
    const [monthlyPayment, setMonthlyPayment] = useState(0);
    const [totalInterest, setTotalInterest] = useState(0);
    const [totalPayment, setTotalPayment] = useState(0);

    useEffect(() => {
        const principal = parseFloat(loanAmount) || 0;
        const rate = parseFloat(interestRate) / 100 / 12;
        const payments = parseFloat(loanTerm) * 12;

        if (principal > 0 && rate > 0 && payments > 0) {
            const monthly = principal * (rate * Math.pow(1 + rate, payments)) / (Math.pow(1 + rate, payments) - 1);
            const total = monthly * payments;
            const interest = total - principal;

            setMonthlyPayment(monthly);
            setTotalPayment(total);
            setTotalInterest(interest);
        }
    }, [loanAmount, interestRate, loanTerm]);

    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#1B4332] flex items-center justify-center">
                    <Calculator className="w-5 h-5 text-[#D4A84B]" />
                </div>
                <div>
                    <h2 className="text-xl font-semibold text-[#1B4332]">Loan Calculator</h2>
                    <p className="text-sm text-gray-500">Estimate your loan payments</p>
                </div>
            </div>

            <div className="space-y-6">
                {/* Loan Amount */}
                <div>
                    <div className="flex items-center justify-between mb-2">
                        <Label className="flex items-center gap-2">
                            <DollarSign className="w-4 h-4 text-gray-400" />
                            Loan Amount
                        </Label>
                        <span className="text-sm font-semibold text-[#1B4332]">
                            ${loanAmount.toLocaleString()}
                        </span>
                    </div>
                    <Slider
                        value={[loanAmount]}
                        onValueChange={([val]) => setLoanAmount(val)}
                        min={10000}
                        max={500000}
                        step={5000}
                        className="mb-2"
                    />
                    <div className="flex justify-between text-xs text-gray-400">
                        <span>$10k</span>
                        <span>$500k</span>
                    </div>
                </div>

                {/* Interest Rate */}
                <div>
                    <div className="flex items-center justify-between mb-2">
                        <Label className="flex items-center gap-2">
                            <Percent className="w-4 h-4 text-gray-400" />
                            Interest Rate
                        </Label>
                        <span className="text-sm font-semibold text-[#1B4332]">
                            {interestRate.toFixed(2)}%
                        </span>
                    </div>
                    <Slider
                        value={[interestRate]}
                        onValueChange={([val]) => setInterestRate(val)}
                        min={1}
                        max={15}
                        step={0.1}
                        className="mb-2"
                    />
                    <div className="flex justify-between text-xs text-gray-400">
                        <span>1%</span>
                        <span>15%</span>
                    </div>
                </div>

                {/* Loan Term */}
                <div>
                    <div className="flex items-center justify-between mb-2">
                        <Label className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            Loan Term
                        </Label>
                        <span className="text-sm font-semibold text-[#1B4332]">
                            {loanTerm} years
                        </span>
                    </div>
                    <Slider
                        value={[loanTerm]}
                        onValueChange={([val]) => setLoanTerm(val)}
                        min={1}
                        max={30}
                        step={1}
                        className="mb-2"
                    />
                    <div className="flex justify-between text-xs text-gray-400">
                        <span>1 year</span>
                        <span>30 years</span>
                    </div>
                </div>

                {/* Results */}
                <div className="pt-6 border-t border-gray-100 space-y-3">
                    <motion.div
                        initial={{ scale: 0.95 }}
                        animate={{ scale: 1 }}
                        className="p-4 rounded-xl bg-gradient-to-br from-[#1B4332] to-[#2D6A4F] text-white"
                    >
                        <p className="text-sm opacity-90 mb-1">Monthly Payment</p>
                        <p className="text-3xl font-bold">${monthlyPayment.toFixed(2)}</p>
                    </motion.div>

                    <div className="grid grid-cols-2 gap-3">
                        <div className="p-3 rounded-xl bg-blue-50 border border-blue-100">
                            <p className="text-xs text-blue-600 mb-1">Total Payment</p>
                            <p className="text-lg font-bold text-blue-900">
                                ${totalPayment.toFixed(0).toLocaleString()}
                            </p>
                        </div>
                        <div className="p-3 rounded-xl bg-purple-50 border border-purple-100">
                            <p className="text-xs text-purple-600 mb-1">Total Interest</p>
                            <p className="text-lg font-bold text-purple-900">
                                ${totalInterest.toFixed(0).toLocaleString()}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="p-4 rounded-xl bg-[#FEFAE0] border border-[#D4A84B]/20 flex items-start gap-3">
                    <TrendingUp className="w-5 h-5 text-[#D4A84B] flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-[#1B4332]">
                        <strong>Note:</strong> This is an estimate. Actual rates and terms may vary based on credit history, 
                        collateral, and program eligibility. Schedule an appointment for personalized guidance.
                    </p>
                </div>
            </div>
        </div>
    );
}