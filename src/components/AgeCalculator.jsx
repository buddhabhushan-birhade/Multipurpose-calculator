import React, { useState } from 'react';

const AgeCalculator = () => {
    const [birthDate, setBirthDate] = useState('');
    const [age, setAge] = useState(null);
    const [error, setError] = useState('');

    const calculateAge = () => {
        setError('');
        if (!birthDate) {
            setError('Please enter your date of birth.');
            return;
        }

        const today = new Date();
        const birth = new Date(birthDate);

        if (birth > today) {
            setError('Birth date cannot be in the future.');
            return;
        }

        let years = today.getFullYear() - birth.getFullYear();
        let months = today.getMonth() - birth.getMonth();
        let days = today.getDate() - birth.getDate();

        if (days < 0) {
            months--;
            const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
            days += prevMonth.getDate();
        }

        if (months < 0) {
            years--;
            months += 12;
        }

        setAge({ years, months, days });
    };

    return (
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800 w-full max-w-lg mx-auto transform transition-all hover:scale-[1.01]">
            <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-2">
                🎂 Age Calculator
            </h3>

            <div className="space-y-6">
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-slate-500 dark:text-slate-400">Date of Birth</label>
                    <input
                        type="date"
                        value={birthDate}
                        onChange={(e) => setBirthDate(e.target.value)}
                        className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-indigo-500 text-lg"
                    />
                </div>

                <button
                    onClick={calculateAge}
                    className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl transition-all shadow-lg shadow-indigo-500/30 active:scale-95 text-lg"
                >
                    Calculate Age
                </button>

                {error && <p className="text-red-500 text-center font-medium animate-bounce">{error}</p>}

                {age && (
                    <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-6 rounded-2xl text-white text-center shadow-lg shadow-indigo-500/20 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <h4 className="text-lg opacity-90 mb-2">You are</h4>
                        <div className="flex justify-center gap-4 text-3xl font-black">
                            <div>{age.years}<span className="text-sm block font-normal opacity-80 mt-1">Years</span></div>
                            <div>{age.months}<span className="text-sm block font-normal opacity-80 mt-1">Months</span></div>
                            <div>{age.days}<span className="text-sm block font-normal opacity-80 mt-1">Days</span></div>
                        </div>
                    </div>
                )}
            </div>

            <p className="mt-8 text-xs text-center text-slate-400 dark:text-slate-500 italic">
                Calculated in real-time based on current local time.
            </p>
        </div>
    );
};

export default AgeCalculator;
