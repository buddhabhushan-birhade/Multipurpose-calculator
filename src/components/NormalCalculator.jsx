import React, { useState } from 'react';

const NormalCalculator = () => {
    const [current, setCurrent] = useState('0');
    const [previous, setPrevious] = useState('');
    const [operation, setOperation] = useState(null);
    const [history, setHistory] = useState([]);

    const handleNumber = (num) => {
        if (current === '0') {
            setCurrent(num.toString());
        } else {
            setCurrent(current + num);
        }
    };

    const handleOperator = (op) => {
        if (operation && current !== '0') {
            calculate();
        }
        setOperation(op);
        setPrevious(current);
        setCurrent('0');
    };

    const clear = () => {
        setCurrent('0');
        setPrevious('');
        setOperation(null);
    };

    const del = () => {
        if (current.length === 1) {
            setCurrent('0');
        } else {
            setCurrent(current.slice(0, -1));
        }
    };

    const calculate = () => {
        let result;
        const prev = parseFloat(previous);
        const curr = parseFloat(current);
        if (isNaN(prev) || isNaN(curr)) return;

        switch (operation) {
            case '+': result = prev + curr; break;
            case '−': result = prev - curr; break;
            case '×': result = prev * curr; break;
            case '÷': result = curr === 0 ? 'Error' : prev / curr; break;
            case '%': result = prev % curr; break;
            default: return;
        }

        const calculationStr = `${previous} ${operation} ${current} = ${result}`;
        setHistory([calculationStr, ...history].slice(0, 10));
        setCurrent(result.toString());
        setPrevious('');
        setOperation(null);
    };

    const buttons = [
        { label: 'C', onClick: clear, type: 'special' },
        { label: 'DEL', onClick: del, type: 'special' },
        { label: '%', onClick: handleOperator, type: 'operator' },
        { label: '÷', onClick: handleOperator, type: 'operator' },
        { label: '7', onClick: handleNumber },
        { label: '8', onClick: handleNumber },
        { label: '9', onClick: handleNumber },
        { label: '×', onClick: handleOperator, type: 'operator' },
        { label: '4', onClick: handleNumber },
        { label: '5', onClick: handleNumber },
        { label: '6', onClick: handleNumber },
        { label: '−', onClick: handleOperator, type: 'operator' },
        { label: '1', onClick: handleNumber },
        { label: '2', onClick: handleNumber },
        { label: '3', onClick: handleNumber },
        { label: '+', onClick: handleOperator, type: 'operator' },
        { label: '0', onClick: handleNumber, colSpan: 'col-span-2' },
        { label: '.', onClick: handleNumber },
        { label: '=', onClick: calculate, type: 'action' },
    ];

    return (
        <div className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-[2rem] shadow-2xl border border-slate-100 dark:border-slate-800 w-full max-w-sm mx-auto flex flex-col gap-6">
            <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl flex flex-col items-end justify-center min-h-[120px] shadow-inner">
                <div className="text-slate-400 dark:text-slate-500 text-sm font-medium mb-1 h-6 tracking-wider">
                    {previous} {operation}
                </div>
                <div className="text-4xl md:text-5xl font-black text-slate-800 dark:text-slate-100 truncate w-full text-right">
                    {current}
                </div>
            </div>

            <div className="grid grid-cols-4 gap-3 md:gap-4">
                {buttons.map((btn, idx) => (
                    <button
                        key={idx}
                        onClick={() => btn.onClick(btn.label)}
                        className={`
                            h-14 md:h-16 rounded-2xl text-lg md:text-xl font-bold transition-all active:scale-90 flex items-center justify-center
                            ${btn.colSpan || ''}
                            ${btn.type === 'special' ? 'bg-orange-100 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400 hover:bg-orange-200 dark:hover:bg-orange-500/20' : ''}
                            ${btn.type === 'operator' ? 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-500/20' : ''}
                            ${btn.type === 'action' ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-500/30' : ''}
                            ${!btn.type ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700/50' : ''}
                        `}
                    >
                        {btn.label}
                    </button>
                ))}
            </div>

            {history.length > 0 && (
                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3">History</h4>
                    <div className="max-h-32 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
                        {history.map((item, idx) => (
                            <div key={idx} className="text-sm text-slate-500 dark:text-slate-400 font-medium py-1 px-3 rounded-lg bg-slate-50/50 dark:bg-slate-800/30">
                                {item}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default NormalCalculator;
