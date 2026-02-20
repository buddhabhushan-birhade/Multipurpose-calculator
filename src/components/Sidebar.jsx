import React from 'react';
import { useTheme } from '../context/ThemeContext';

const Sidebar = ({ activeCalculator, setActiveCalculator }) => {
    const { isDarkMode, toggleTheme } = useTheme();

    const calculators = [
        { id: 'normal', name: 'Normal', icon: '🔢' },
        { id: 'scientific', name: 'Scientific', icon: '🧪' },
        { id: 'bmi', name: 'BMI', icon: '⚖️' },
        { id: 'age', name: 'Age', icon: '🎂' },
        { id: 'date', name: 'Date', icon: '📅' },
        { id: 'currency', name: 'Currency', icon: '💱' },
    ];

    return (
        <nav className={`w-full md:w-72 md:min-h-screen p-6 flex flex-col gap-8 border-b md:border-b-0 md:border-r transition-all duration-300 ${isDarkMode
                ? 'bg-slate-900 border-slate-800 text-slate-100'
                : 'bg-white border-slate-100 text-slate-900'
            }`}>
            <div className="flex items-center gap-3 px-2">
                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
                    <span className="text-xl font-bold">M</span>
                </div>
                <h2 className="text-2xl font-black tracking-tight">MultiCalc</h2>
            </div>

            <ul className="flex-1 space-y-2 overflow-y-auto pr-2 custom-scrollbar">
                {calculators.map(calc => (
                    <li key={calc.id}>
                        <button
                            className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-200 group ${activeCalculator === calc.id
                                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30 font-bold'
                                    : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400'
                                }`}
                            onClick={() => setActiveCalculator(calc.id)}
                        >
                            <span className="text-xl group-hover:scale-110 transition-transform">{calc.icon}</span>
                            <span className="text-sm uppercase tracking-widest font-semibold">{calc.name}</span>
                        </button>
                    </li>
                ))}
            </ul>

            <button
                className="mt-auto p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors flex items-center justify-center gap-3 shadow-inner"
                onClick={toggleTheme}
            >
                {isDarkMode ? '☀️' : '🌙'}
                <span className="text-xs font-bold uppercase tracking-wider">
                    {isDarkMode ? 'Light Mode' : 'Dark Mode'}
                </span>
            </button>
        </nav>
    );
};

export default Sidebar;
