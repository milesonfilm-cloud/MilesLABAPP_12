import React from 'react';
import { Icon } from '../components/Icon';

const SafetyCard: React.FC<{ title: string; children: React.ReactNode; }> = ({ title, children }) => (
    <div className={`bg-card-bg p-6 rounded-3xl h-full border border-gray-200/80`}>
        <h3 className={`text-lg font-display tracking-wider text-dark-text mb-3`}>{title}</h3>
        <p className={`text-muted-text leading-relaxed`}>{children}</p>
    </div>
);


const Safety: React.FC = () => {
    return (
        <div>
            <div className="text-center mb-12">
                 <h1 className="text-4xl font-display tracking-wider text-dark-text">Safety Essentials</h1>
                <p className="mt-2 text-muted-text">Work smart, work safe. A quick guide to darkroom safety.</p>
            </div>
            
            <div className="max-w-5xl mx-auto space-y-12">
                <div>
                    <h2 className="text-2xl font-display tracking-wider text-dark-text mb-6 pb-2 border-b border-gray-200/80">Chemical Handling</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <SafetyCard title="Wear Protection">
                            Always wear nitrile gloves and safety glasses. Some chemicals can be absorbed through the skin or cause serious eye damage. A lab apron is also recommended.
                        </SafetyCard>
                         <SafetyCard title="Mix Safely">
                            When mixing powdered chemicals, wear a dust mask to avoid inhalation. When diluting acids, always add acid to water, never the other way around, to avoid a violent reaction.
                        </SafetyCard>
                         <SafetyCard title="Label Everything">
                            Clearly label all bottles with the contents, concentration, and date mixed. Never store chemicals in food or drink containers.
                        </SafetyCard>
                        <SafetyCard title="No Food or Drink">
                            Absolutely no eating, drinking, or smoking in the area where you mix and handle chemicals. This prevents accidental ingestion of toxic substances.
                        </SafetyCard>
                    </div>
                </div>

                <div>
                    <h2 className="text-2xl font-display tracking-wider text-dark-text mb-6 pb-2 border-b border-gray-200/80">Environment</h2>
                     <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <SafetyCard title="Ensure Ventilation">
                           Good airflow is crucial. Use an extractor fan that vents to the outside. If you can smell the chemicals strongly, your ventilation is inadequate. Take frequent breaks in fresh air.
                        </SafetyCard>
                         <SafetyCard title="Clean Spills Immediately">
                            Keep paper towels and a designated bin handy. Clean up any spills as soon as they happen to prevent skin contact and reduce fumes.
                        </SafetyCard>
                        <SafetyCard title="Electrical Safety">
                            Keep all electrical equipment (timers, radios) away from wet areas. Use outlets with Ground Fault Circuit Interrupters (GFCI) for added protection, especially in bathrooms or basements.
                        </SafetyCard>
                    </div>
                </div>

                <div>
                    <h2 className="text-2xl font-display tracking-wider text-dark-text mb-6 pb-2 border-b border-gray-200/80">Disposal & Emergency</h2>
                     <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <SafetyCard title="Responsible Disposal">
                           Never pour used fixer down the drain, as it contains silver. Collect it in a sealed container and take it to your local hazardous waste disposal facility. Other chemicals may have similar restrictions.
                        </SafetyCard>
                         <SafetyCard title="Emergency Plan">
                            Know where your nearest eyewash station or shower is. In case of skin contact, flush with water for 15 minutes. For eye contact, flush immediately and seek medical attention. Keep poison control numbers readily available.
                        </SafetyCard>
                        <SafetyCard title="Know Your Chemicals (SDS)">
                            For every chemical you use, look up its Safety Data Sheet (SDS/MSDS). This document provides detailed information about potential hazards and safe handling procedures.
                        </SafetyCard>
                    </div>
                </div>
            </div>
        </div>
    );
};
// FIX: Added default export for the Safety component.
export default Safety;