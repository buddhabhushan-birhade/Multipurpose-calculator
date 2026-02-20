import React, { useState } from 'react';

const DateCalculator = () => {
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [diff, setDiff] = useState(null);
    const [error, setError] = useState('');

    const calculateDiff = () => {
        setError('');
        if (!startDate || !endDate) {
            setError('Please select both dates.');
            return;
        }

        const start = new Date(startDate);
        const end = new Date(endDate);

        const timeDiff = Math.abs(end - start);
        const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));

        const years = Math.floor(days / 365);
        const remainingDays = days % 365;
        const months = Math.floor(remainingDays / 30);
        const finalDays = remainingDays % 30;

        setDiff({ years, months, days: finalDays, totalDays: days });
    };

    return (
        <div className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] shadow-2xl border border-slate-100 dark:border-slate-800 w-full max-w-lg mx-auto transform transition-all hover:scale-[1.01]">
            <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100 mb-8 flex items-center gap-3">
                <span className="p-2 bg-blue-100 dark:bg-blue-500/10 text-blue-600 rounded-xl text-xl text-center flex items-center justify-center h-10 w-10">📅</span>
                Date Calculator
            </h3>

            <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest pl-1">Start Date</label>
                        <input
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-blue-500 text-lg transition-all"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest pl-1">End Date</label>
                        <input
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-blue-500 text-lg transition-all"
                        />
                    </div>
                </div>

                <button
                    onClick={calculateDiff}
                    className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl transition-all shadow-lg shadow-blue-500/30 active:scale-95 text-lg"
                >
                    Calculate Difference
                </button>

                {error && <p className="text-red-500 text-center font-bold animate-pulse">{error}</p>}

                {diff && (
                    <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-8 rounded-3xl text-white text-center shadow-xl shadow-blue-500/20 animate-in slide-in-from-bottom-8 duration-500">
                        <h4 className="text-lg opacity-80 mb-6 font-medium tracking-tight">Time Difference</h4>
                        <div className="grid grid-cols-3 gap-4 mb-6">
                            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4">
                                <p className="text-3xl font-black">{diff.years}</p>
                                <p className="text-[10px] uppercase font-bold opacity-70 mt-1">Years</p>
                            </div>
                            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4">
                                <p className="text-3xl font-black">{diff.months}</p>
                                <p className="text-[10px] uppercase font-bold opacity-70 mt-1">Months</p>
                            </div>
                            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4">
                                <p className="text-3xl font-black">{diff.days}</p>
                                <p className="text-[10px] uppercase font-bold opacity-70 mt-1">Days</p>
                            </div>
                        </div>
                        <div className="px-6 py-2 bg-white/20 backdrop-blur-md rounded-full inline-block font-bold text-sm">
                            Total: {diff.totalDays} Days
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DateCalculator;
