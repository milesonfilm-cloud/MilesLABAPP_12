import React, { useState, createContext, useContext, ReactNode, useEffect, useMemo } from 'react';
import type { LogbookEntry } from '../types';
import { filmStocks } from '../data/mockData';
import { Icon } from '../components/Icon';
import { useRecipes } from '../contexts/RecipeContext';

// --- Logbook Context ---

interface LogbookContextType {
  entries: LogbookEntry[];
  addEntry: (entry: Omit<LogbookEntry, 'id'>) => void;
  updateEntry: (updatedEntry: LogbookEntry) => void;
  deleteEntry: (entryId: string) => void;
}

const LogbookContext = createContext<LogbookContextType | undefined>(undefined);
const LOGBOOK_STORAGE_KEY = 'milesonfilm-development-logs';

export const LogbookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [entries, setEntries] = useState<LogbookEntry[]>(() => {
    try {
      const savedEntries = localStorage.getItem(LOGBOOK_STORAGE_KEY);
      return savedEntries ? JSON.parse(savedEntries) : [];
    } catch (error) {
      console.error("Could not load logbook from localStorage", error);
      return [];
    }
  });
  
  const { recipes } = useRecipes();

  // Seed with a sample entry if the logbook is empty and recipes have loaded
  useEffect(() => {
    if (entries.length === 0 && recipes.length > 0) {
      const sampleRecipe = recipes.find(r => r.process === 'B&W') || recipes[0];
      const newEntry: LogbookEntry = {
        id: `log-${new Date().getTime()}`,
        date: new Date().toISOString().split('T')[0],
        filmStock: sampleRecipe.filmStock,
        recipeId: sampleRecipe.id,
        recipeName: sampleRecipe.name,
        chemistryType: sampleRecipe.process === 'B&W' ? 'B&W' : 'Color',
        pushPull: 'none',
        notes: 'My first development log!\nThis is just a sample entry to get you started.'
      };
      setEntries([newEntry]);
    }
  }, [recipes, entries.length]);


  useEffect(() => {
    try {
      localStorage.setItem(LOGBOOK_STORAGE_KEY, JSON.stringify(entries));
    } catch (error) {
      console.error("Could not save logbook to localStorage", error);
    }
  }, [entries]);

  const addEntry = (entry: Omit<LogbookEntry, 'id'>) => {
    const newEntry: LogbookEntry = { ...entry, id: `log-${new Date().getTime()}` };
    setEntries(prevEntries => [...prevEntries, newEntry].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
  };

  const updateEntry = (updatedEntry: LogbookEntry) => {
    setEntries(prevEntries =>
      prevEntries.map(entry => (entry.id === updatedEntry.id ? updatedEntry : entry))
      .sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    );
  };
  
  const deleteEntry = (entryId: string) => {
    if (window.confirm('Are you sure you want to delete this development log?')) {
        setEntries(prevEntries => prevEntries.filter(entry => entry.id !== entryId));
    }
  }

  return (
    <LogbookContext.Provider value={{ entries, addEntry, updateEntry, deleteEntry }}>
      {children}
    </LogbookContext.Provider>
  );
};

export const useLogbook = () => {
  const context = useContext(LogbookContext);
  if (context === undefined) throw new Error('useLogbook must be used within a LogbookProvider');
  return context;
};

// --- Logbook Components ---

const LogFormModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  entry?: LogbookEntry | null; // Can be a full entry for editing, or a partial one for reuse
}> = ({ isOpen, onClose, entry }) => {
  const { addEntry, updateEntry } = useLogbook();
  const { recipes } = useRecipes();
  
  const isEditMode = entry && !!entry.id;

  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    filmStock: recipes[0]?.filmStock || '',
    recipeId: recipes[0]?.id || '',
    pushPull: 'none' as 'none' | 'push' | 'pull',
    notes: '',
  });

  useEffect(() => {
    if (entry) {
        setFormData({
            date: entry.date || new Date().toISOString().split('T')[0],
            filmStock: entry.filmStock || '',
            recipeId: entry.recipeId || '',
            pushPull: entry.pushPull || 'none',
            notes: entry.notes || '',
        })
    } else {
        // Reset for new entry
        setFormData({
            date: new Date().toISOString().split('T')[0],
            filmStock: recipes[0]?.filmStock || '',
            recipeId: recipes[0]?.id || '',
            pushPull: 'none',
            notes: '',
        });
    }
  }, [entry, isOpen, recipes])

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedRecipe = recipes.find(r => r.id === formData.recipeId);
    if (!selectedRecipe) {
        alert("Please select a valid recipe.");
        return;
    }

    const logData: Omit<LogbookEntry, 'id'> = {
        date: formData.date,
        filmStock: formData.filmStock,
        recipeId: formData.recipeId,
        pushPull: formData.pushPull,
        notes: formData.notes,
        recipeName: selectedRecipe.name,
        chemistryType: selectedRecipe.process === 'B&W' ? 'B&W' : 'Color'
    };
    
    if (isEditMode) {
      updateEntry({ ...logData, id: entry.id });
    } else {
      addEntry(logData);
    }
    onClose();
  };

  const inputClass = "w-full bg-white/40 dark:bg-dark-card backdrop-blur-xl border border-white/20 dark:border-dark-border rounded-2xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-accent dark:focus:ring-dark-accent text-light-text dark:text-dark-text placeholder:text-muted-text/80 dark:placeholder:text-dark-muted-text/80 transition-shadow";
  const selectClass = `${inputClass} appearance-none`;
  const labelClass = "block text-sm font-medium text-muted-text dark:text-dark-muted-text mb-2 uppercase tracking-wider pl-4";

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-light-bg dark:bg-dark-card rounded-4xl w-full max-w-md max-h-[90vh] flex flex-col shadow-2xl">
        <header className="p-4 border-b border-gray-200/80 dark:border-dark-border flex justify-between items-center">
          <h2 className="text-xl font-display tracking-wider text-light-text dark:text-dark-text">{isEditMode ? 'Edit Log' : 'New Development Log'}</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-white/60 dark:hover:bg-dark-border transition-colors">
            <Icon name="close" className="w-6 h-6 text-light-text dark:text-dark-text" />
          </button>
        </header>
        <form onSubmit={handleSubmit} className="overflow-y-auto p-6 space-y-4">
            <div>
                <label htmlFor="date" className={labelClass}>Date</label>
                <input type="date" id="date" name="date" value={formData.date} onChange={handleChange} className={inputClass} />
            </div>
            <div>
                <label htmlFor="filmStock" className={labelClass}>Film Stock</label>
                <select id="filmStock" name="filmStock" value={formData.filmStock} onChange={handleChange} className={selectClass} required>
                    {filmStocks.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                </select>
            </div>
            <div>
                <label htmlFor="recipeId" className={labelClass}>Recipe</label>
                <select id="recipeId" name="recipeId" value={formData.recipeId} onChange={handleChange} className={selectClass} required>
                    <option value="" disabled>Select a recipe</option>
                    {recipes.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                </select>
            </div>
            <div>
                <label className={labelClass}>Push / Pull</label>
                <div className="flex gap-2 p-1.5 bg-white/40 dark:bg-dark-bg/20 backdrop-blur-xl border border-white/20 dark:border-dark-border rounded-2xl">
                    {(['none', 'push', 'pull'] as const).map(val => (
                        <button type="button" key={val} onClick={() => setFormData(p => ({...p, pushPull: val}))} className={`w-full py-2 rounded-xl text-center capitalize transition-colors ${formData.pushPull === val ? 'bg-accent text-accent-text dark:bg-dark-accent dark:text-dark-bg' : 'text-light-text dark:text-dark-text'}`}>
                            {val}
                        </button>
                    ))}
                </div>
            </div>
             <div>
                <label htmlFor="notes" className={labelClass}>Notes</label>
                <textarea id="notes" name="notes" value={formData.notes} onChange={handleChange} className={inputClass} rows={4} placeholder="e.g., Agitation method, water temp, any issues..." />
            </div>
        </form>
         <footer className="p-4 border-t border-gray-200/80 dark:border-dark-border mt-auto">
            <button type="submit" onClick={handleSubmit} className="w-full bg-accent text-accent-text dark:bg-dark-accent dark:text-dark-bg font-bold py-4 px-10 rounded-2xl active:scale-95 transition-transform duration-150 text-lg">
                {isEditMode ? 'Save Changes' : 'Save Log'}
            </button>
        </footer>
      </div>
    </div>
  );
};

const LogCard: React.FC<{ entry: LogbookEntry; onEdit: (e: LogbookEntry) => void; onDelete: (id: string) => void; onReuse: (e: LogbookEntry) => void;}> = ({ entry, onEdit, onDelete, onReuse }) => {
    return (
        <div className="bg-white/40 dark:bg-dark-card backdrop-blur-xl border-white/20 dark:border-none dark:shadow-neumorphic-dark p-5 rounded-3xl flex flex-col">
            <div className="flex-grow">
                <div className="flex justify-between items-start">
                    <h3 className="text-lg font-semibold text-light-text dark:text-dark-text pr-2">{entry.filmStock}</h3>
                    {entry.pushPull !== 'none' && <span className="text-xs font-mono uppercase bg-light-text/10 dark:bg-dark-text/10 text-light-text dark:text-dark-text px-2 py-1 rounded-full">{entry.pushPull}</span>}
                </div>
                <p className="text-sm text-muted-text dark:text-dark-muted-text mt-1">{entry.recipeName}</p>
                <p className="text-xs text-muted-text dark:text-dark-muted-text mt-1">{new Date(entry.date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                {entry.notes && <p className="text-sm text-light-text dark:text-dark-text mt-4 whitespace-pre-wrap bg-light-text/5 dark:bg-dark-text/5 p-3 rounded-lg">{entry.notes}</p>}
            </div>
            <div className="mt-4 pt-4 border-t border-white/20 dark:border-dark-border flex justify-between items-center">
                <button onClick={() => onReuse(entry)} className="flex items-center gap-2 text-sm text-light-text dark:text-dark-text font-medium px-3 py-2 rounded-xl bg-white/60 dark:bg-dark-border hover:bg-white dark:hover:bg-dark-border/60 active:scale-95 transition-all">
                    <Icon name="refresh" className="w-4 h-4"/>
                    Reuse
                </button>
                <div className="flex gap-2">
                     <button onClick={() => onDelete(entry.id)} className="p-2.5 rounded-xl text-danger hover:bg-danger/10 active:scale-95 transition-all" aria-label="Delete log">
                        <Icon name="trash" className="w-5 h-5"/>
                    </button>
                     <button onClick={() => onEdit(entry)} className="p-2.5 rounded-xl text-light-text dark:text-dark-text bg-white/60 dark:bg-dark-border hover:bg-white dark:hover:bg-dark-border/60 active:scale-95 transition-all" aria-label="Edit log">
                        <Icon name="edit" className="w-5 h-5"/>
                    </button>
                </div>
            </div>
        </div>
    )
}

const Logbook: React.FC = () => {
  const { entries, deleteEntry } = useLogbook();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<LogbookEntry | null>(null);
  const [activeTab, setActiveTab] = useState<'B&W' | 'Color'>('B&W');
  
  const handleEdit = (entry: LogbookEntry) => {
    setEditingEntry(entry);
    setIsModalOpen(true);
  };
  
  const handleReuse = (entry: LogbookEntry) => {
    // Setting an entry without an ID tells the modal it's a new entry pre-filled with data
    setEditingEntry({ ...entry, id: '', date: new Date().toISOString().split('T')[0] });
    setIsModalOpen(true);
  }

  const handleAddNew = () => {
    setEditingEntry(null);
    setIsModalOpen(true);
  };

  const groupedEntries = useMemo(() => {
    const filtered = entries.filter(e => e.chemistryType === activeTab);
    // FIX: The accumulator is explicitly typed to ensure `groupedEntries` has the correct type.
    // This resolves an issue where `monthEntries` was inferred as `unknown`.
    return filtered.reduce((acc: Record<string, LogbookEntry[]>, entry) => {
        const date = new Date(entry.date + 'T00:00:00'); // Ensure date is parsed correctly
        const monthYear = date.toLocaleString('default', { month: 'long', year: 'numeric' });
        if (!acc[monthYear]) {
            acc[monthYear] = [];
        }
        acc[monthYear].push(entry);
        return acc;
    }, {});
  }, [entries, activeTab]);

  const getTabClass = (tabName: 'B&W' | 'Color') => `w-full py-3 px-4 text-center font-semibold rounded-2xl transition-all duration-200 ${activeTab === tabName ? 'bg-accent text-accent-text dark:bg-dark-accent dark:text-dark-bg' : 'bg-white/40 dark:bg-dark-card backdrop-blur-xl hover:bg-white/60 dark:hover:bg-dark-border text-light-text dark:text-dark-text'}`;

  return (
    <div>
      <LogFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} entry={editingEntry} />
      <div className="text-center mb-6">
        <h1 className="text-4xl font-display tracking-wider text-heading-color">Logbook</h1>
        <p className="mt-1 text-muted-text dark:text-dark-muted-text">Your film development journal.</p>
      </div>
      
      <div className="flex justify-center mb-8">
        <button onClick={handleAddNew} className="flex-shrink-0 flex items-center justify-center gap-2 px-5 py-3 rounded-2xl font-medium transition-all duration-150 bg-accent text-accent-text hover:bg-accent/80 dark:bg-dark-accent dark:text-dark-bg active:scale-95">
            <Icon name="add" className="w-5 h-5" />
            <span>New Log</span>
        </button>
      </div>
      
      <div className="max-w-xs mx-auto p-1.5 bg-white/40 dark:bg-dark-card/50 backdrop-blur-xl border border-white/20 dark:border-dark-border rounded-3xl flex gap-1.5 mb-8">
          <button onClick={() => setActiveTab('B&W')} className={getTabClass('B&W')}>B&W</button>
          <button onClick={() => setActiveTab('Color')} className={getTabClass('Color')}>Color</button>
      </div>

      <div className="space-y-8">
        {Object.keys(groupedEntries).length > 0 ? (
          Object.entries(groupedEntries).map(([monthYear, monthEntries]) => (
            <section key={monthYear}>
                <h2 className="text-lg font-display tracking-widest text-muted-text dark:text-dark-muted-text mb-4 pb-2 border-b border-gray-200/80 dark:border-dark-border">{monthYear}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {monthEntries.map(entry => (
                        <LogCard 
                            key={entry.id} 
                            entry={entry} 
                            onEdit={handleEdit} 
                            onDelete={deleteEntry}
                            onReuse={handleReuse}
                        />
                    ))}
                </div>
            </section>
          ))
        ) : (
          <div className="text-center py-16 bg-white/40 dark:bg-dark-card backdrop-blur-xl border border-white/20 dark:border-dark-border rounded-3xl">
            <p className="text-muted-text dark:text-dark-muted-text">No {activeTab} development logs yet.</p>
            <button onClick={handleAddNew} className="mt-4 text-accent-blue dark:text-dark-accent font-semibold">Create your first {activeTab} log</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Logbook;