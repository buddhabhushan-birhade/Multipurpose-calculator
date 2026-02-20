import React, { Suspense, lazy } from 'react';

const NormalCalculator = lazy(() => import('./NormalCalculator'));
const ScientificCalculator = lazy(() => import('./ScientificCalculator'));
const BMICalculator = lazy(() => import('./BMICalculator'));
const AgeCalculator = lazy(() => import('./AgeCalculator'));
const DateCalculator = lazy(() => import('./DateCalculator'));
const CurrencyConverter = lazy(() => import('./CurrencyConverter'));

const CalculatorWrapper = ({ activeCalculator }) => {
    const renderCalculator = () => {
        switch (activeCalculator) {
            case 'normal':
                return <NormalCalculator />;
            case 'scientific':
                return <ScientificCalculator />;
            case 'bmi':
                return <BMICalculator />;
            case 'age':
                return <AgeCalculator />;
            case 'date':
                return <DateCalculator />;
            case 'currency':
                return <CurrencyConverter />;
            default:
                return <NormalCalculator />;
        }
    };

    return (
        <div className="calculator-wrapper fade-in w-full">
            <Suspense fallback={
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
                </div>
            }>
                {renderCalculator()}
            </Suspense>
        </div>
    );
};

export default CalculatorWrapper;
