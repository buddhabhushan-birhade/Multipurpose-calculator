import React, { useState } from 'react';

const BMICalculator = () => {
    const [weight, setWeight] = useState('');
    const [height, setHeight] = useState('');
    const [bmi, setBmi] = useState(null);
    const [category, setCategory] = useState('');
    const [error, setError] = useState('');

    const calculateBMI = (e) => {
        e.preventDefault();
        setError('');

        const w = parseFloat(weight);
        const h = parseFloat(height) / 100;

        if (!w || !h || w <= 0 || h <= 0) {
            setError('Please enter valid weight and height.');
            return;
        }

        const bmiValue = (w / (h * h)).toFixed(1);
        setBmi(bmiValue);

        if (bmiValue < 18.5) setCategory('Underweight');
        else if (bmiValue < 25) setCategory('Normal weight');
        else if (bmiValue < 30) setCategory('Overweight');
        else setCategory('Obese');
    };

    return (
        <div className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] shadow-2xl border border-slate-100 dark:border-slate-800 w-full max-w-lg mx-auto transform transition-all hover:scale-[1.01]">
            <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100 mb-8 flex items-center gap-3">
                <span className="p-2 bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 rounded-xl text-xl text-center flex items-center justify-center h-10 w-10">⚖️</span>
                BMI Calculator
            </h3>

            <form onSubmit={calculateBMI} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest pl-1">Weight (kg)</label>
                        <input
                            type="number"
                            value={weight}
                            onChange={(e) => setWeight(e.target.value)}
                            placeholder="e.g. 70"
                            className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-emerald-500 text-lg transition-all"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest pl-1">Height (cm)</label>
                        <input
                            type="number"
                            value={height}
                            onChange={(e) => setHeight(e.target.value)}
                            placeholder="e.g. 175"
                            className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-emerald-500 text-lg transition-all"
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-2xl transition-all shadow-lg shadow-emerald-500/30 active:scale-95 text-lg"
                >
                    Calculate BMI
                </button>
            </form>

            {error && <p className="mt-6 text-red-500 text-center font-bold animate-pulse">{error}</p>}

            {bmi && (
                <div className="mt-10 p-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl text-white text-center shadow-xl shadow-emerald-500/20 animate-in zoom-in duration-500">
                    <h4 className="text-lg opacity-80 mb-2 font-medium tracking-tight">Your BMI Result</h4>
                    <p className="text-6xl font-black mb-4">{bmi}</p>
                    <div className="px-6 py-2 bg-white/20 backdrop-blur-md rounded-full inline-block font-bold text-sm tracking-widest uppercase">
                        {category}
                    </div>
                </div>
            )}

            <div className="mt-10 grid grid-cols-3 gap-2 px-2">
                {[
                    { label: 'Normal', range: '18.5 - 25', color: 'bg-emerald-500' },
                    { label: 'Overweight', range: '25 - 30', color: 'bg-orange-500' },
                    { label: 'Obese', range: '30+', color: 'bg-red-500' }
                ].map((item, i) => (
                    <div key={i} className="text-center">
                        <div className={`h-1 w-full rounded-full ${item.color} mb-2 opacity-30`}></div>
                        <p className="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 tracking-tighter">{item.label}</p>
                        <p className="text-[9px] font-medium text-slate-300 dark:text-slate-600">{item.range}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BMICalculator;
