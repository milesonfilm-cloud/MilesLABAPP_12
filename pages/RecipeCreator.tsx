import React, { useState, useEffect, useMemo } from 'react';
import type { DevelopmentStep, Recipe, FilmFormat, Process } from '../types';
import { useRecipes } from '../contexts/RecipeContext';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { filmStocks, developers } from '../data/mockData';

const defaultSteps: Record<Process, DevelopmentStep[]> = {
  'B&W': [
    { name: 'Pre-Soak', duration: 60, notes: 'Optional' },
    { name: 'Developer', duration: 450, notes: '' },
    { name: 'Stop Bath', duration: 30, notes: '' },
    { name: 'Fixer', duration: 300, notes: '' },
    { name: 'Wash', duration: 600, notes: '' },
    { name: 'Final Rinse', duration: 60, notes: 'Wetting agent' },
  ],
  'C-41': [
    { name: 'Developer', duration: 210, notes: '38°C / 100°F' },
    { name: 'Blix', duration: 390, notes: 'Bleach+Fixer' },
    { name: 'Wash', duration: 180, notes: '' },
    { name: 'Stabilizer', duration: 60, notes: '' },
  ],
  'E-6': [
     { name: 'First Developer', duration: 390, notes: '38°C / 100°F' },
     { name: 'First Wash', duration: 120, notes: '' },
     { name: 'Reversal Bath', duration: 120, notes: '' },
     { name: 'Color Developer', duration: 390, notes: '38°C / 100°F' },
     { name: 'Pre-Bleach', duration: 120, notes: '' },
     { name: 'Bleach', duration: 420, notes: '' },
     { name: 'Fixer', duration: 240, notes: '' },
     { name: 'Final Wash', duration: 240, notes: '' },
     { name: 'Final Rinse', duration: 60, notes: '' },
  ],
  'ECN-2': [
      { name: 'Remjet Removal', duration: 60, notes: 'Alkaline pre-bath' },
      { name: 'Developer', duration: 180, notes: '41.1°C' },
      { name: 'Stop Bath', duration: 60, notes: '' },
      { name: 'Bleach', duration: 180, notes: '' },
      { name: 'Fixer', duration: 240, notes: '' },
      { name: 'Wash', duration: 180, notes: '' },
      { name: 'Final Rinse', duration: 60, notes: 'Stabilizer' },
  ]
};

const ImportModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onSelect: (recipe: Recipe) => void;
  recipes: Recipe[];
}> = ({ isOpen, onClose, onSelect, recipes }) => {
    if(!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white/40 dark:bg-dark-card backdrop-blur-xl border border-white/20 dark:border-dark-border rounded-3xl w-full max-w-md max-h-[80vh] flex flex-col">
                <div className="p-4 border-b border-white/20 dark:border-dark-border flex justify-between items-center">
                    <h3 className="text-lg font-bold text-light-text dark:text-dark-text">Import Recipe Data</h3>
                    <button onClick={onClose} className="p-2 rounded-full bg-white/40 dark:bg-dark-border hover:bg-white/60 dark:hover:bg-dark-border/80 transition-colors">
                        <Icon name="close" className="w-5 h-5 text-light-text dark:text-dark-text" />
                    </button>
                </div>
                <div className="overflow-y-auto p-4">
                    <ul className="space-y-2">
                        {recipes.map(recipe => (
                            <li key={recipe.id}>
                                <button onClick={() => onSelect(recipe)} className="w-full text-left p-3 rounded-2xl hover:bg-white/40 dark:hover:bg-dark-border transition-colors">
                                    <p className="font-bold text-light-text dark:text-dark-text">{recipe.name}</p>
                                    <p className="text-sm text-muted-text dark:text-dark-muted-text">{recipe.filmStock} / {recipe.developer}</p>
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    )
}


const RecipeCreator: React.FC = () => {
  const { recipeId } = useParams<{ recipeId: string }>();
  const { recipes, addRecipe, updateRecipe } = useRecipes();
  const navigate = useNavigate();
  const location = useLocation();
  const templateRecipe = location.state?.templateRecipe as Recipe | undefined;

  const isEditMode = !!recipeId;

  const [name, setName] = useState('');
  const [filmStock, setFilmStock] = useState('');
  const [developer, setDeveloper] = useState('');
  const [filmFormat, setFilmFormat] = useState<FilmFormat>('35mm');
  const [process, setProcess] = useState<Process>('B&W');
  const [description, setDescription] = useState('');
  const [steps, setSteps] = useState<DevelopmentStep[]>(defaultSteps['B&W']);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  
  const availableDevelopers = useMemo(() => {
    return developers.filter(d => d.process === process);
  }, [process]);

  // Effect 1: Load data for editing or copying a recipe.
  useEffect(() => {
    const recipeToLoad = isEditMode
      ? recipes.find(r => r.id === recipeId)
      : templateRecipe;

    if (recipeToLoad) {
      setName(templateRecipe ? `${recipeToLoad.name} (Copy)` : recipeToLoad.name);
      setFilmStock(recipeToLoad.filmStock);
      setDeveloper(recipeToLoad.developer);
      setFilmFormat(recipeToLoad.format);
      setProcess(recipeToLoad.process);
      setDescription(recipeToLoad.description || '');
      setSteps(recipeToLoad.steps);
    } else if (isEditMode && !recipeToLoad) {
      // Invalid edit URL, go back
      navigate('/develop');
    }
  }, [recipeId, templateRecipe, isEditMode, recipes, navigate]);

  // Effect 2: Automatically update the process when the film stock changes.
  useEffect(() => {
    const selectedStock = filmStocks.find(s => s.name === filmStock);
    if (selectedStock) {
      let newProcess: Process = 'B&W';
      switch (selectedStock.type) {
        case 'Color Negative': newProcess = 'C-41'; break;
        case 'Color Reversal': newProcess = 'E-6'; break;
        case 'Cinema': newProcess = 'ECN-2'; break;
        default: newProcess = 'B&W'; break;
      }
      if (process !== newProcess) {
        setProcess(newProcess);
      }
    }
  }, [filmStock]);

  // Effect 3: Update developer and default steps when the process changes.
  useEffect(() => {
    const compatibleDevelopers = developers.filter(d => d.process === process);
    const currentDeveloperIsCompatible = compatibleDevelopers.some(d => d.name === developer);

    if (!currentDeveloperIsCompatible) {
      setDeveloper(compatibleDevelopers.length > 0 ? compatibleDevelopers[0].name : '');
    }

    if (!isEditMode) {
      setSteps(defaultSteps[process] || []);
    }
  }, [process, isEditMode]);

  const handleImportSelect = (recipe: Recipe) => {
      setName(`${recipe.name} (Copy)`);
      setFilmStock(recipe.filmStock);
      setDeveloper(recipe.developer);
      setFilmFormat(recipe.format);
      setProcess(recipe.process);
      setDescription(recipe.description || '');
      setSteps(recipe.steps);
      setIsImportModalOpen(false);
  }

  const handleStepTextChange = (index: number, field: 'name' | 'notes', value: string) => {
    const newSteps = [...steps];
    (newSteps[index] as any)[field] = value;
    setSteps(newSteps);
  };

  const handleTimeChange = (index: number, unit: 'minutes' | 'seconds', value: string) => {
    const newSteps = [...steps];
    const currentStep = newSteps[index];

    const currentMinutes = Math.floor(currentStep.duration / 60);
    const currentSeconds = currentStep.duration % 60;

    let newMinutes = currentMinutes;
    let newSeconds = currentSeconds;

    const parsedValue = parseInt(value, 10);
    const finalValue = isNaN(parsedValue) ? 0 : parsedValue;

    if (unit === 'minutes') {
        newMinutes = finalValue;
    } else if (unit === 'seconds') {
        newSeconds = finalValue;
    }
    
    currentStep.duration = (newMinutes * 60) + newSeconds;
    setSteps(newSteps);
  };

  const addStep = () => {
    setSteps([...steps, { name: 'New Step', duration: 60, notes: '' }]);
  };

  const removeStep = (index: number) => {
    setSteps(steps.filter((_, i) => i !== index));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !filmStock || !developer) {
        alert("Please fill in all required fields: Name, Film Stock, and Developer.");
        return;
    }
    const recipeData = {
        name,
        filmStock,
        developer,
        format: filmFormat,
        process: process,
        steps,
        description,
    };
    
    if(isEditMode && recipeId) {
        const originalRecipe = recipes.find(r => r.id === recipeId)!;
        updateRecipe({ ...originalRecipe, ...recipeData });
    } else {
        addRecipe(recipeData);
    }
    navigate('/develop');
  };

  const inputClass = "w-full bg-white/40 dark:bg-dark-card backdrop-blur-xl border border-white/20 dark:border-dark-border rounded-2xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-accent dark:focus:ring-dark-accent text-light-text dark:text-dark-text placeholder:text-muted-text/80 dark:placeholder:text-dark-muted-text/80 transition-shadow";
  const selectClass = `${inputClass} appearance-none`;
  const labelClass = "block text-sm font-medium text-muted-text dark:text-dark-muted-text mb-2 uppercase tracking-wider pl-4";
  
  return (
    <div className="max-w-4xl mx-auto">
      <ImportModal isOpen={isImportModalOpen} onClose={() => setIsImportModalOpen(false)} onSelect={handleImportSelect} recipes={recipes} />
      <div className="text-center mb-10">
        <h1 className="text-4xl font-display tracking-wider text-light-text dark:text-dark-text">{isEditMode ? 'Edit Recipe' : 'Create Recipe'}</h1>
        <p className="mt-1 text-muted-text dark:text-dark-muted-text">
          {isEditMode ? 'Modify your existing process.' : 'Define your own development process.'}
        </p>
      </div>
      
      {!isEditMode && (
          <div className="text-center mb-8">
               <button 
                type="button" 
                onClick={() => setIsImportModalOpen(true)}
                className="bg-white/40 dark:bg-dark-card backdrop-blur-xl border border-white/20 dark:border-dark-border text-light-text dark:text-dark-text font-semibold py-3 px-6 rounded-2xl hover:bg-white/60 dark:hover:bg-dark-border active:scale-95 transition-all duration-150 flex items-center gap-2 mx-auto"
                >
                   <Icon name="import" className="w-5 h-5" />
                   Import From Recipe
               </button>
          </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white/40 dark:bg-dark-card/50 backdrop-blur-xl border border-white/20 dark:border-dark-border p-6 rounded-3xl">
          <h2 className="text-lg font-display tracking-widest text-light-text dark:text-dark-text mb-4">Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className={labelClass}>Name *</label>
              <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} required />
            </div>
            <div>
              <label htmlFor="description" className={labelClass}>Description</label>
              <input type="text" id="description" value={description} onChange={(e) => setDescription(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label htmlFor="filmStock" className={labelClass}>Film Stock *</label>
              <select id="filmStock" value={filmStock} onChange={e => setFilmStock(e.target.value)} className={selectClass} required>
                <option value="" disabled>Select a film stock</option>
                {filmStocks.map(stock => (
                  <option key={stock.id} value={stock.name}>{stock.name}</option>
                ))}
              </select>
            </div>
             <div>
              <label htmlFor="process" className={labelClass}>Process *</label>
              <select id="process" value={process} onChange={(e) => setProcess(e.target.value as Process)} className={selectClass} required>
                <option value="B&W">B&W</option>
                <option value="C-41">C-41</option>
                <option value="ECN-2">ECN-2</option>
                <option value="E-6">E-6</option>
              </select>
            </div>
            <div>
              <label htmlFor="developer" className={labelClass}>Developer *</label>
              <select id="developer" value={developer} onChange={e => setDeveloper(e.target.value)} className={selectClass} required>
                <option value="" disabled>Select a developer</option>
                {availableDevelopers.map(dev => (
                  <option key={dev.id} value={dev.name}>{dev.name}</option>
                ))}
              </select>
            </div>
             <div>
              <label htmlFor="filmFormat" className={labelClass}>Format *</label>
              <select id="filmFormat" value={filmFormat} onChange={(e) => setFilmFormat(e.target.value as FilmFormat)} className={selectClass} required>
                <option value="35mm">35mm</option>
                <option value="120mm">120mm</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white/40 dark:bg-dark-card/50 backdrop-blur-xl border border-white/20 dark:border-dark-border p-6 rounded-3xl">
            <h2 className="text-lg font-display tracking-widest text-light-text dark:text-dark-text mb-4">Steps</h2>
            <div className="space-y-4">
                {steps.map((step, index) => (
                <div key={index} className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr_auto] sm:items-end gap-x-4 gap-y-2 p-2 rounded-2xl">
                    <div className="flex-grow">
                        <label className={labelClass}>Step Name</label>
                        <input type="text" value={step.name} onChange={(e) => handleStepTextChange(index, 'name', e.target.value)} className={inputClass} />
                    </div>
                    
                    <div className="flex-shrink-0">
                        <label className={labelClass}>Duration</label>
                        <div className="flex items-center gap-2">
                            <input type="number" placeholder="Min" min="0" value={Math.floor(step.duration / 60)} onChange={(e) => handleTimeChange(index, 'minutes', e.target.value)} className={`${inputClass} w-20 p-3 text-center`} />
                            <input type="number" placeholder="Sec" min="0" max="59" value={step.duration % 60} onChange={(e) => handleTimeChange(index, 'seconds', e.target.value)} className={`${inputClass} w-20 p-3 text-center`} />
                        </div>
                    </div>

                    <div className="flex-grow">
                        <label className={labelClass}>Notes</label>
                        <input type="text" value={step.notes || ''} onChange={(e) => handleStepTextChange(index, 'notes', e.target.value)} className={inputClass} />
                    </div>

                    <div className="flex-shrink-0 self-center sm:self-end sm:pb-1">
                        <button type="button" onClick={() => removeStep(index)} className="p-3 rounded-2xl text-danger bg-white/40 dark:bg-dark-card hover:bg-white/60 dark:hover:bg-dark-border active:scale-95 transition-all">
                            <Icon name="trash" className="w-5 h-5"/>
                        </button>
                    </div>
                </div>
                ))}
            </div>
            <button type="button" onClick={addStep} className="mt-4 flex items-center gap-2 text-light-text dark:text-dark-text font-medium px-4 py-2 rounded-2xl bg-white/40 dark:bg-dark-card hover:bg-white/60 dark:hover:bg-dark-border active:scale-95 transition-all">
                <Icon name="add" className="w-5 h-5"/>
                Add Step
            </button>
        </div>

        <div className="text-right">
            <button type="submit" className="bg-accent text-accent-text dark:bg-dark-accent dark:text-dark-bg font-bold py-4 px-10 rounded-2xl active:scale-95 transition-transform duration-150 text-lg">
                {isEditMode ? 'Save Changes' : 'Save Recipe'}
            </button>
        </div>
      </form>
    </div>
  );
};

export default RecipeCreator;