import React, { useState, useMemo } from 'react';
import { Icon } from '../components/Icon';

// Generic card component, renamed from SafetyCard/InfoCard
const InfoCard: React.FC<{ title: string; children: React.ReactNode; }> = ({ title, children }) => (
    <div className={`bg-white/40 dark:bg-dark-card backdrop-blur-xl border border-white/20 dark:border-none dark:shadow-neumorphic-dark p-6 rounded-3xl h-full`}>
        <h3 className={`text-lg font-display tracking-wider text-light-text dark:text-dark-text mb-3`}>{title}</h3>
        <p className={`text-muted-text dark:text-dark-muted-text leading-relaxed`}>{children}</p>
    </div>
);

const SafetyContent: React.FC = () => (
    <div className="space-y-12">
        <div>
            <h2 className="text-2xl font-display tracking-wider text-light-text dark:text-dark-text mb-6 pb-2 border-b border-gray-200/80 dark:border-dark-border">Chemical Handling</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InfoCard title="Wear Protection">
                    Always wear nitrile gloves and safety glasses. Some chemicals can be absorbed through the skin or cause serious eye damage. A lab apron is also recommended.
                </InfoCard>
                 <InfoCard title="Mix Safely">
                    When mixing powdered chemicals, wear a dust mask to avoid inhalation. When diluting acids, always add acid to water, never the other way around, to avoid a violent reaction.
                </InfoCard>
                 <InfoCard title="Label Everything">
                    Clearly label all bottles with the contents, concentration, and date mixed. Never store chemicals in food or drink containers.
                </InfoCard>
                <InfoCard title="No Food or Drink">
                    Absolutely no eating, drinking, or smoking in the area where you mix and handle chemicals. This prevents accidental ingestion of toxic substances.
                </InfoCard>
            </div>
        </div>
        <div>
            <h2 className="text-2xl font-display tracking-wider text-light-text dark:text-dark-text mb-6 pb-2 border-b border-gray-200/80 dark:border-dark-border">Environment</h2>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <InfoCard title="Ensure Ventilation">
                   Good airflow is crucial. Use an extractor fan that vents to the outside. If you can smell the chemicals strongly, your ventilation is inadequate. Take frequent breaks in fresh air.
                </InfoCard>
                 <InfoCard title="Clean Spills Immediately">
                    Keep paper towels and a designated bin handy. Clean up any spills as soon as they happen to prevent skin contact and reduce fumes.
                </InfoCard>
                <InfoCard title="Electrical Safety">
                    Keep all electrical equipment (timers, radios) away from wet areas. Use outlets with Ground Fault Circuit Interrupters (GFCI) for added protection, especially in bathrooms or basements.
                </InfoCard>
            </div>
        </div>
        <div>
            <h2 className="text-2xl font-display tracking-wider text-light-text dark:text-dark-text mb-6 pb-2 border-b border-gray-200/80 dark:border-dark-border">Disposal & Emergency</h2>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <InfoCard title="Responsible Disposal">
                   Never pour used fixer down the drain, as it contains silver. Collect it in a sealed container and take it to your local hazardous waste disposal facility. Other chemicals may have similar restrictions.
                </InfoCard>
                 <InfoCard title="Emergency Plan">
                    Know where your nearest eyewash station or shower is. In case of skin contact, flush with water for 15 minutes. For eye contact, flush immediately and seek medical attention. Keep poison control numbers readily available.
                </InfoCard>
                <InfoCard title="Know Your Chemicals (SDS)">
                    For every chemical you use, look up its Safety Data Sheet (SDS/MSDS). This document provides detailed information about potential hazards and safe handling procedures.
                </InfoCard>
            </div>
        </div>
    </div>
);

// Content from original Tools.tsx
const ToolCard: React.FC<{ title: string; icon: string; children: React.ReactNode, bgClass?: string, textClass?: string }> = ({ title, icon, children }) => {
    return (
         <div className={`bg-white/40 dark:bg-dark-card backdrop-blur-xl border border-white/20 dark:border-none dark:shadow-neumorphic-dark p-6 rounded-3xl h-full`}>
            <div className="flex items-center gap-3 mb-4">
                <Icon name={icon} className={`w-6 h-6 text-light-text dark:text-dark-text`} />
                <h2 className={`text-lg font-display tracking-widest text-light-text dark:text-dark-text`}>{title}</h2>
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
    const inputClass = "w-full bg-white/40 dark:bg-dark-card backdrop-blur-xl border border-white/20 dark:border-dark-border rounded-2xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-accent dark:focus:ring-dark-accent text-light-text dark:text-dark-text text-center text-lg placeholder:text-muted-text/80 dark:placeholder:text-dark-muted-text/80 transition-shadow";
    return (
        <div className="flex items-center gap-4">
            <div className="flex-1">
                <label className="block text-sm text-muted-text dark:text-dark-muted-text mb-2 text-center">Celsius (°C)</label>
                <input type="number" value={celsius} onChange={handleCelsiusChange} className={inputClass} />
            </div>
            <div className="pt-8 text-2xl text-muted-text dark:text-dark-muted-text">=</div>
            <div className="flex-1">
                <label className="block text-sm text-muted-text dark:text-dark-muted-text mb-2 text-center">Fahrenheit (°F)</label>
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
        if (isNaN(numA) || isNaN(numB) || isNaN(vol) || (numA + numB) === 0) return { volumeA: '---', volumeB: '---' };
        const totalParts = numA + numB;
        const vA = (vol / totalParts) * numA;
        const vB = (vol / totalParts) * numB;
        return { volumeA: vA.toFixed(1), volumeB: vB.toFixed(1) };
    }, [totalVolume, partA, partB]);
    const inputClass = "w-full bg-white/40 dark:bg-dark-card backdrop-blur-xl border border-white/20 dark:border-dark-border rounded-2xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-accent dark:focus:ring-dark-accent text-light-text dark:text-dark-text placeholder:text-muted-text/80 dark:placeholder:text-dark-muted-text/80 transition-shadow";
    const smallInputClass = `${inputClass} text-center`;
    return (
        <div className="space-y-4">
            <div>
                <label className="block text-sm text-muted-text dark:text-dark-muted-text mb-2 pl-4">Total Volume (ml)</label>
                <input type="number" value={totalVolume} onChange={e => setTotalVolume(e.target.value)} className={inputClass} />
            </div>
            <div className="flex items-center gap-2">
                <div className="flex-1">
                    <label className="block text-sm text-muted-text dark:text-dark-muted-text mb-2 text-center">Ratio</label>
                    <div className="flex items-center gap-2">
                        <input type="number" value={partA} onChange={e => setPartA(e.target.value)} className={smallInputClass} />
                        <span className="text-lg text-muted-text dark:text-dark-muted-text">+</span>
                        <input type="number" value={partB} onChange={e => setPartB(e.target.value)} className={smallInputClass} />
                    </div>
                </div>
            </div>
            <div className="pt-4 text-center">
                <p className="text-muted-text dark:text-dark-muted-text">You need:</p>
                <p className="text-2xl font-sans text-light-text dark:text-dark-text"><span className="font-bold">{volumeA}ml</span> of Conc. + <span className="font-bold">{volumeB}ml</span> of Water</p>
            </div>
        </div>
    );
};
const PushPullGuide: React.FC = () => (
    <div className="space-y-4 text-muted-text dark:text-dark-muted-text">
        <p>Pushing or pulling film involves intentionally under- or over-exposing it, then compensating during development. This is a powerful creative tool.</p>
        <div className="overflow-x-auto"><table className="w-full text-left">
            <thead><tr className="border-b-2 border-gray-200/80 dark:border-dark-border"><th className="p-2 font-bold text-light-text dark:text-dark-text">Adjustment</th><th className="p-2 font-bold text-light-text dark:text-dark-text">Effect</th></tr></thead>
            <tbody>
                <tr className="border-b border-gray-200/80 dark:border-dark-border"><td className="p-2 font-semibold">Push +1 Stop</td><td className="p-2">More contrast & grain. For low light. <br/>(+20-30% dev time)</td></tr>
                <tr className="border-b border-gray-200/80 dark:border-dark-border"><td className="p-2 font-semibold">Push +2 Stops</td><td className="p-2">High contrast, more grain. <br/>(+50-75% dev time)</td></tr>
                <tr><td className="p-2 font-semibold">Pull -1 Stop</td><td className="p-2">Less contrast, finer grain. For bright scenes. <br/>(-20-25% dev time)</td></tr>
            </tbody>
        </table></div>
        <p className="text-xs pt-2 text-dark-muted-text"><strong>Disclaimer:</strong> These are general guidelines. Always check specific datasheets.</p>
    </div>
);

const ToolsContent: React.FC = () => (
    <div className="max-w-3xl mx-auto grid grid-cols-1 gap-4">
         <ToolCard title="Temp. Converter" icon="thermometer"><TemperatureConverter /></ToolCard>
         <ToolCard title="Dilution Calculator" icon="calculator"><DilutionCalculator /></ToolCard>
         <ToolCard title="Push/Pull Guide" icon="adjustments"><PushPullGuide /></ToolCard>
    </div>
);

// New content section from the former Community page
const TipsContent: React.FC = () => (
    <div className="space-y-12">
        <div>
            <h2 className="text-2xl font-display tracking-wider text-light-text dark:text-dark-text mb-6 pb-2 border-b border-gray-200/80 dark:border-dark-border">General Advice</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <InfoCard title="Consistent Agitation">
                   Your agitation pattern greatly affects contrast. Whether you use inversions or twists, aim for the same rhythm and intensity every time for repeatable results.
                </InfoCard>
                 <InfoCard title="Temperature is Key">
                    Even a one-degree change in developer temperature can alter your results. Use a water bath to keep your chemistry stable throughout the entire development process.
                </InfoCard>
                 <InfoCard title="Use a Wetting Agent">
                    A final rinse with a wetting agent like Photo-Flo or Ilfotol is essential. It prevents water spots and drying marks, giving you clean, professional-looking negatives.
                </InfoCard>
            </div>
        </div>
        <div>
            <h2 className="text-2xl font-display tracking-wider text-light-text dark:text-dark-text mb-6 pb-2 border-b border-gray-200/80 dark:border-dark-border">Common Mistakes to Avoid</h2>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <InfoCard title="Light Leaks">
                   Before processing, double-check that your darkroom (or changing bag) is completely light-proof. Even a tiny leak can fog your film. Loading film onto the reel is the most vulnerable step.
                </InfoCard>
                 <InfoCard title="Exhausted Chemicals">
                    Developer and fixer have limited capacities. Keep track of how many rolls you've processed with a batch of chemistry. Using exhausted chemicals will lead to thin or milky negatives.
                </InfoCard>
                <InfoCard title="Forgetting the Stop Bath">
                    Skipping the stop bath can exhaust your fixer much faster by carrying over active developer. While a water rinse is better than nothing, a proper stop bath ensures development halts immediately.
                </InfoCard>
            </div>
        </div>
    </div>
);


// New Essentials Component
const Essentials: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'tools' | 'safety' | 'tips'>('tools');

    const getTabClass = (tabName: 'tools' | 'safety' | 'tips') => {
        return `w-full py-3 px-4 text-center font-semibold rounded-2xl transition-all duration-200 ${
            activeTab === tabName ? 'bg-accent text-accent-text dark:bg-dark-accent dark:text-dark-bg' : 'bg-white/40 dark:bg-dark-card backdrop-blur-xl hover:bg-white/60 dark:hover:bg-dark-border text-light-text dark:text-dark-text'
        }`;
    }

    return (
        <div>
            <div className="text-center mb-8">
                <h1 className="text-4xl font-display tracking-wider text-heading-color">Essentials</h1>
                <p className="mt-2 text-muted-text dark:text-dark-muted-text">Your darkroom utilities, safety, and tips.</p>
            </div>
            
            <div className="max-w-md mx-auto p-1.5 bg-white/40 dark:bg-dark-card/50 backdrop-blur-xl border border-white/20 dark:border-dark-border rounded-3xl flex gap-1.5 mb-8">
                <button onClick={() => setActiveTab('tools')} className={getTabClass('tools')}>Tools</button>
                <button onClick={() => setActiveTab('safety')} className={getTabClass('safety')}>Safety</button>
                <button onClick={() => setActiveTab('tips')} className={getTabClass('tips')}>Tips</button>
            </div>
            
            <div>
                {activeTab === 'tools' && <ToolsContent />}
                {activeTab === 'safety' && <SafetyContent />}
                {activeTab === 'tips' && <TipsContent />}
            </div>
        </div>
    );
};

export default Essentials;