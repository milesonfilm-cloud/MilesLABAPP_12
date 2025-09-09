import React, { useState, useMemo } from 'react';
import type { FilmFormat, Process, Recipe } from '../types';
import { useRecipes } from '../contexts/RecipeContext';
import { useNavigate, Link } from 'react-router-dom';
import { Icon } from '../components/Icon';

const DevelopmentGuide: React.FC = () => {
  const { recipes, toggleFavorite } = useRecipes();
  const navigate = useNavigate();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [showFavorites, setShowFavorites] = useState(false);

  const filteredAndSortedRecipes = useMemo(() => {
    return recipes
      .filter(recipe => {
        const matchesSearch = searchTerm === '' ||
            recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            recipe.filmStock.toLowerCase().includes(searchTerm.toLowerCase()) ||
            recipe.developer.toLowerCase().includes(searchTerm.toLowerCase());
        
        const matchesFavorites = !showFavorites || recipe.isFavorite;

        return matchesSearch && matchesFavorites;
      })
      .sort((a, b) => (b.isFavorite ? 1 : 0) - (a.isFavorite ? 1 : 0));
  }, [recipes, searchTerm, showFavorites]);

  const handleEditClick = (e: React.MouseEvent, recipe: Recipe) => {
    e.stopPropagation(); // Prevent card click
    if (recipe.isCustom) {
      navigate(`/edit/${recipe.id}`);
    } else {
      // For built-in recipes, navigate to create page with recipe as a template
      navigate('/create', { state: { templateRecipe: recipe } });
    }
  };
  
  const handleFavoriteClick = (e: React.MouseEvent, recipeId: string) => {
    e.stopPropagation(); // Prevent card click
    toggleFavorite(recipeId);
  }

  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-4xl font-display tracking-wider text-dark-text">Development Guide</h1>
        <p className="mt-1 text-muted-text">Find the perfect development recipe for your film.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <input
            type="text"
            placeholder="Search recipes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-card-bg border border-gray-200/80 rounded-2xl py-3 px-5 focus:outline-none focus:ring-2 focus:ring-accent text-dark-text transition-shadow placeholder:text-muted-text"
        />
        <button
            onClick={() => setShowFavorites(!showFavorites)}
            className={`w-full md:w-auto flex-shrink-0 flex items-center justify-center gap-2 px-5 py-3 rounded-2xl font-medium transition-colors duration-150 ${
                showFavorites
                ? 'text-retro-yellow bg-retro-yellow/10 border border-retro-yellow/20'
                : 'text-dark-text bg-card-bg border border-gray-200/80 hover:bg-white'
            }`}
        >
            <Icon name={showFavorites ? "star-filled" : "star"} className={`w-5 h-5 ${showFavorites ? 'text-retro-yellow' : ''}`} />
            Favorites
        </button>
        <Link
            to="/create"
            className="w-full md:w-auto flex-shrink-0 flex items-center justify-center gap-2 px-5 py-3 rounded-2xl font-medium transition-all duration-150 bg-accent text-accent-text hover:bg-accent/80 active:scale-95"
        >
            <Icon name="add" className="w-5 h-5" />
            <span>Create Recipe</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAndSortedRecipes.length > 0 ? (
          filteredAndSortedRecipes.map(recipe => {
            const isColorProcess = recipe.process === 'C-41' || recipe.process === 'E-6' || recipe.process === 'ECN-2';
            const isBwProcess = recipe.process === 'B&W';

            let cardClasses = 'bg-card-bg border-gray-200/80';
            let textClasses = 'text-dark-text';
            let mutedTextClasses = 'text-muted-text';
            let editButtonClasses = 'text-dark-text bg-white/60 hover:bg-white';
            let favoriteIconClasses = 'text-muted-text hover:text-retro-yellow';

            if (isBwProcess) {
                cardClasses = 'bg-bw-spectrum';
                textClasses = 'text-retro-cream';
                mutedTextClasses = 'text-gray-300';
                editButtonClasses = 'text-retro-cream bg-gray-700/60 hover:bg-gray-700';
                favoriteIconClasses = 'text-gray-300 hover:text-retro-yellow';
            } else if (isColorProcess) {
                cardClasses = 'bg-color-spectrum';
                textClasses = 'text-dark-text';
                mutedTextClasses = 'text-muted-text';
                editButtonClasses = 'text-dark-text bg-white/60 hover:bg-white';
                favoriteIconClasses = 'text-muted-text hover:text-retro-yellow';
            }
            
            return (
              <div key={recipe.id} 
                className={`rounded-3xl p-5 flex flex-col justify-between cursor-pointer hover:-translate-y-1 active:scale-95 transition-all duration-200 ${cardClasses}`}
                onClick={() => navigate(`/process/${recipe.id}`)}
              >
                <div>
                  <div className="flex justify-between items-start">
                      <h2 className={`text-lg font-semibold pr-4 ${textClasses}`}>{recipe.name}</h2>
                      <button onClick={(e) => handleFavoriteClick(e, recipe.id)} className={`p-1 -mr-1 -mt-1 transition-colors ${favoriteIconClasses}`}>
                          <Icon name={recipe.isFavorite ? "star-filled" : "star"} className={`w-6 h-6 ${recipe.isFavorite ? 'text-retro-yellow' : ''}`}/>
                      </button>
                  </div>

                  <p className={`text-sm mt-1 ${mutedTextClasses}`}>By {recipe.author || 'Community'}</p>
                </div>
                <div className="mt-6 flex items-end justify-between">
                    <div className={`text-sm flex items-center gap-2 ${mutedTextClasses}`}>
                      {isColorProcess && <div className={`w-2.5 h-2.5 rounded-full ${isBwProcess ? 'bg-white/50' : 'bg-dark-text/50'}`}></div>}
                      <span>{recipe.process} &bull; {recipe.format}</span>
                    </div>
                    <button
                      onClick={(e) => handleEditClick(e, recipe)}
                      className={`flex-shrink-0 p-2.5 rounded-xl active:scale-95 transition-all ${editButtonClasses}`}
                      title={recipe.isCustom ? "Edit Recipe" : "Copy & Edit Recipe"}
                    >
                      <Icon name="edit" className="w-5 h-5"/>
                    </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-full text-center py-16 bg-card-bg rounded-3xl border border-gray-200/80">
            <p className="text-muted-text">No recipes found. Try adjusting your search or filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DevelopmentGuide;