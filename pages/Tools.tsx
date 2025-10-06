import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';

const ToolCard: React.FC<{ title: string; icon: string; children: React.ReactNode, bgClass?: string, textClass?: string }> = ({ title, icon, children, bgClass = 'bg-card-bg', textClass = 'text-dark-text' }) => {
    return (
         <div className={`bg-white/40 backdrop-blur-xl border border-white/20 p-6 rounded-3xl h-full`}>
            <div className="flex items-center gap-3 mb-4">
                <Icon name={icon} className={`w-6 h-6 ${textClass}`} />
                <h2 className={`text-lg font-display tracking-widest ${textClass}`}>{title}</h2>
            </div>
            <div>{children}</div>
        </div>
    );
};

const TemperatureConverter: React.FC = () => {
    const [celsius, setCelsius] = useState('');
    const [fahrenheit, setFahrenheit] = useState('');

    const handleCelsiusChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const C = e.target.value;
        setCelsius(C);
        if (C === '') {
            setFahrenheit('');
        } else {
            const F = (parseFloat(C) * 9/5) + 32;
            setFahrenheit(F.toFixed(1));
        }
    };

    const handleFahrenheitChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const F = e.target.value;
        setFahrenheit(F);
        if (F === '') {
            setCelsius('');
        } else {
            const C = (parseFloat(F) - 32) * 5/9;
            setCelsius(C.toFixed(1));
        }
    };
    
    const inputClass = "w-full bg-white/40 backdrop-blur-xl border border-white/20 rounded-2xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-accent text-dark-text text-center text-lg placeholder:text-muted-text/80 transition-shadow";

    return (
        <div className="flex items-center gap-4">
            <div className="flex-1">
                <label className="block text-sm text-muted-text mb-2 text-center">Celsius (°C)</label>
                <input type="number" value={celsius} onChange={handleCelsiusChange} className={inputClass} />
            </div>
            <div className="pt-8 text-2xl text-muted-text">=</div>
            <div className="flex-1">
                <label className="block text-sm text-muted-text mb-2 text-center">Fahrenheit (°F)</label>
                <input type="number" value={fahrenheit} onChange={handleFahrenheitChange} className={inputClass} />
            </div>
        </div>
    );
};

const DilutionCalculator: React.FC = () => {
    const [totalVolume, setTotalVolume] = useState('1000');
    const [partA, setPartA] = useState('1');
    const [partB, setPartB] = useState('9');

    const { volumeA, volumeB } = useMemo(() => {
        const numA = parseFloat(partA);
        const numB = parseFloat(partB);
        const vol = parseFloat(totalVolume);

        if (isNaN(numA) || isNaN(numB) || isNaN(vol) || (numA + numB) === 0) {
            return { volumeA: '---', volumeB: '---' };
        }
        
        const totalParts = numA + numB;
        const vA = (vol / totalParts) * numA;
        const vB = (vol / totalParts) * numB;

        return { volumeA: vA.toFixed(1), volumeB: vB.toFixed(1) };
    }, [totalVolume, partA, partB]);

    const inputClass = "w-full bg-white/40 backdrop-blur-xl border border-white/20 rounded-2xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-accent text-dark-text placeholder:text-muted-text/80 transition-shadow";
    const smallInputClass = `${inputClass} text-center`;

    return (
        <div className="space-y-4">
            <div>
                <label className="block text-sm text-muted-text mb-2 pl-4">Total Volume (ml)</label>
                <input type="number" value={totalVolume} onChange={e => setTotalVolume(e.target.value)} className={inputClass} />
            </div>
            <div className="flex items-center gap-2">
                <div className="flex-1">
                    <label className="block text-sm text-muted-text mb-2 text-center">Ratio</label>
                    <div className="flex items-center gap-2">
                        <input type="number" value={partA} onChange={e => setPartA(e.target.value)} className={smallInputClass} />
                        <span className="text-lg text-muted-text">+</span>
                        <input type="number" value={partB} onChange={e => setPartB(e.target.value)} className={smallInputClass} />
                    </div>
                </div>
            </div>
            <div className="pt-4 text-center">
                <p className="text-muted-text">You need:</p>
                <p className="text-2xl font-sans text-dark-text">
                    <span className="font-bold">{volumeA}ml</span> of Conc. + <span className="font-bold">{volumeB}ml</span> of Water
                </p>
            </div>
        </div>
    );
};

const PushPullGuide: React.FC = () => {
    return (
        <div className="space-y-4 text-muted-text">
            <p>
                Pushing or pulling film involves intentionally under- or over-exposing it, then compensating during development. This is a powerful creative tool.
            </p>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b-2 border-gray-200/80">
                            <th className="p-2 font-bold text-dark-text">Adjustment</th>
                            <th className="p-2 font-bold text-dark-text">Effect</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="border-b border-gray-200/80">
                            <td className="p-2 font-semibold">Push +1 Stop</td>
                            <td className="p-2">More contrast & grain. For low light. <br/>(+20-30% dev time)</td>
                        </tr>
                        <tr className="border-b border-gray-200/80">
                            <td className="p-2 font-semibold">Push +2 Stops</td>
                            <td className="p-2">High contrast, more grain. <br/>(+50-75% dev time)</td>
                        </tr>
                        <tr>
                            <td className="p-2 font-semibold">Pull -1 Stop</td>
                            <td className="p-2">Less contrast, finer grain. For bright scenes. <br/>(-20-25% dev time)</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <p className="text-xs pt-2 text-gray-400">
                <strong>Disclaimer:</strong> These are general guidelines. Always check specific datasheets.
            </p>
        </div>
    );
};

const Tools: React.FC = () => {
    return (
        <div>
            <div className="text-center mb-12">
                <h1 className="text-4xl font-display tracking-wider text-dark-text">Darkroom Tools</h1>
                <p className="mt-2 text-muted-text">Handy utilities for your development process.</p>
            </div>
            <div className="max-w-3xl mx-auto grid grid-cols-1 gap-4">
                 <ToolCard title="Temp. Converter" icon="thermometer">
                    <TemperatureConverter />
                 </ToolCard>
                 <ToolCard title="Dilution Calculator" icon="calculator">
                    <DilutionCalculator />
                 </ToolCard>
                 <ToolCard title="Push/Pull Guide" icon="adjustments">
                    <PushPullGuide />
                 </ToolCard>
            </div>
        </div>
    );
};

export default Tools;
