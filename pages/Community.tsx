import React from 'react';
import { Icon } from '../components/Icon';

const InfoCard: React.FC<{ title: string; children: React.ReactNode; }> = ({ title, children }) => (
    <div className={`bg-card-bg p-6 rounded-3xl h-full border border-gray-200/80`}>
        <h3 className={`text-lg font-display tracking-wider text-dark-text mb-3`}>{title}</h3>
        <p className={`text-muted-text leading-relaxed`}>{children}</p>
    </div>
);


const Community: React.FC = () => {
    return (
        <div>
            <div className="text-center mb-12">
                 <h1 className="text-4xl font-display tracking-wider text-dark-text">Community Tips</h1>
                <p className="mt-2 text-muted-text">Shared knowledge and best practices from fellow film developers.</p>
            </div>
            
            <div className="max-w-5xl mx-auto space-y-12">
                <div>
                    <h2 className="text-2xl font-display tracking-wider text-dark-text mb-6 pb-2 border-b border-gray-200/80">General Advice</h2>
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
                    <h2 className="text-2xl font-display tracking-wider text-dark-text mb-6 pb-2 border-b border-gray-200/80">Common Mistakes to Avoid</h2>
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
        </div>
    );
};

export default Community;