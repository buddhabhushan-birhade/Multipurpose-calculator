import React, { useState } from 'react';

const exchangeRates = {
    USD: 1,
    EUR: 0.92,
    GBP: 0.79,
    INR: 83.12,
    JPY: 150.25,
    AUD: 1.53,
    CAD: 1.35
};

const CurrencyConverter = () => {
    const [amount, setAmount] = useState('');
    const [fromCurrency, setFromCurrency] = useState('USD');
    const [toCurrency, setToCurrency] = useState('INR');
    const [result, setResult] = useState(null);

    const handleConvert = () => {
        if (!amount || isNaN(amount)) return;

        const inUSD = parseFloat(amount) / exchangeRates[fromCurrency];
        const converted = inUSD * exchangeRates[toCurrency];
        setResult(converted.toFixed(2));
    };

    return (
        <div className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] shadow-2xl border border-slate-100 dark:border-slate-800 w-full max-w-lg mx-auto transform transition-all hover:scale-[1.01]">
            <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100 mb-8 flex items-center gap-3">
                <span className="p-2 bg-amber-100 dark:bg-amber-500/10 text-amber-600 rounded-xl text-xl text-center flex items-center justify-center h-10 w-10">💱</span>
                Currency Converter
            </h3>

            <div className="space-y-8">
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest pl-1">Amount to Convert</label>
                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.00"
                        className="w-full p-5 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-amber-500 text-2xl font-bold transition-all"
                    />
                </div>

                <div className="grid grid-cols-2 gap-6 relative">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest pl-1">From</label>
                        <select
                            value={fromCurrency}
                            onChange={(e) => setFromCurrency(e.target.value)}
                            className="w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-amber-500 font-bold"
                        >
                            {Object.keys(exchangeRates).map(curr => (
                                <option key={curr} value={curr}>{curr}</option>
                            ))}
                        </select>
                    </div>

                    <div className="absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-full flex items-center justify-center shadow-md z-10 text-xs">
                        ↔️
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest pl-1">To</label>
                        <select
                            value={toCurrency}
                            onChange={(e) => setToCurrency(e.target.value)}
                            className="w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-amber-500 font-bold"
                        >
                            {Object.keys(exchangeRates).map(curr => (
                                <option key={curr} value={curr}>{curr}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <button
                    onClick={handleConvert}
                    className="w-full py-4 bg-amber-600 hover:bg-amber-700 text-white font-black rounded-2xl transition-all shadow-lg shadow-amber-500/30 active:scale-95 text-lg"
                >
                    Convert Now
                </button>

                {result && (
                    <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-8 rounded-3xl text-white text-center shadow-xl shadow-amber-500/20 animate-in zoom-in duration-500">
                        <h4 className="text-sm opacity-80 mb-2 font-black uppercase tracking-[0.2em]">{amount} {fromCurrency} equals</h4>
                        <p className="text-5xl font-black">{result}</p>
                        <p className="text-xl font-bold opacity-90 mt-1">{toCurrency}</p>
                    </div>
                )}

                <div className="pt-6 border-t border-slate-100 dark:border-slate-800 text-center">
                    <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                        Exch. Rate: 1 {fromCurrency} = {(exchangeRates[toCurrency] / exchangeRates[fromCurrency]).toFixed(4)} {toCurrency}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default CurrencyConverter;
