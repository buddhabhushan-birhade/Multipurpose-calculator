import React, { useState } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import Sidebar from './components/Sidebar'
import CalculatorWrapper from './components/CalculatorWrapper'

function App() {
    const [activeCalculator, setActiveCalculator] = useState('normal')

    return (
        <ThemeProvider>
            <div className="flex flex-col md:flex-row min-h-screen w-full bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
                <Sidebar activeCalculator={activeCalculator} setActiveCalculator={setActiveCalculator} />
                <main className="flex-1 p-6 md:p-12 flex justify-center items-start overflow-y-auto">
                    <CalculatorWrapper activeCalculator={activeCalculator} />
                </main>
            </div>
        </ThemeProvider>
    )
}

export default App
