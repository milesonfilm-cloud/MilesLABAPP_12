import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import type { Recipe } from '../types';
import { recipes as initialRecipes } from '../data/mockData';

interface RecipeContextType {
  recipes: Recipe[];
  addRecipe: (recipe: Omit<Recipe, 'id' | 'isCustom'>) => void;
  updateRecipe: (updatedRecipe: Recipe) => void;
  toggleFavorite: (recipeId: string) => void;
}

const RecipeContext = createContext<RecipeContextType | undefined>(undefined);
const RECIPES_STORAGE_KEY = 'milesonfilm-recipes';

export const RecipeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [recipes, setRecipes] = useState<Recipe[]>(() => {
    try {
      const savedRecipes = localStorage.getItem(RECIPES_STORAGE_KEY);
      return savedRecipes ? JSON.parse(savedRecipes) : initialRecipes;
    } catch (error) {
      console.error("Could not load recipes from localStorage", error);
      return initialRecipes;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(RECIPES_STORAGE_KEY, JSON.stringify(recipes));
    } catch (error) {
      console.error("Could not save recipes to localStorage", error);
    }
  }, [recipes]);

  const addRecipe = (recipe: Omit<Recipe, 'id' | 'isCustom'>) => {
    const newRecipe: Recipe = {
      ...recipe,
      id: `custom-${new Date().getTime()}`,
      isCustom: true,
      author: 'You',
      isFavorite: false,
    };
    setRecipes(prevRecipes => [newRecipe, ...prevRecipes]);
  };

  const updateRecipe = (updatedRecipe: Recipe) => {
    setRecipes(prevRecipes =>
      prevRecipes.map(recipe =>
        recipe.id === updatedRecipe.id ? updatedRecipe : recipe
      )
    );
  };

  const toggleFavorite = (recipeId: string) => {
    setRecipes(prevRecipes =>
      prevRecipes.map(recipe =>
        recipe.id === recipeId ? { ...recipe, isFavorite: !recipe.isFavorite } : recipe
      )
    );
  };

  return (
    <RecipeContext.Provider value={{ recipes, addRecipe, updateRecipe, toggleFavorite }}>
      {children}
    </RecipeContext.Provider>
  );
};

export const useRecipes = () => {
  const context = useContext(RecipeContext);
  if (context === undefined) {
    throw new Error('useRecipes must be used within a RecipeProvider');
  }
  return context;
};
