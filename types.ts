export type FilmFormat = '35mm' | '120mm';
export type FilmType = 'B&W' | 'Color Negative' | 'Color Reversal' | 'Cinema';
export type Process = 'B&W' | 'C-41' | 'ECN-2' | 'E-6';

export interface DevelopmentStep {
  name: string;
  duration: number; // in seconds
  notes?: string;
}

export interface Recipe {
  id: string;
  name:string;
  filmStock: string;
  developer: string;
  format: FilmFormat;
  process: Process;
  steps: DevelopmentStep[];
  isCustom?: boolean;
  isFavorite?: boolean;
  description?: string;
  author?: string;
}

export interface FilmStock {
  id: string;
  name: string;
  brand: string;
  type: FilmType;
  formats: FilmFormat[];
}

export interface Developer {
  id: string;
  name: string;
  brand: string;
  process: Process;
}

export interface LogbookEntry {
  id: string;
  date: string; // The date of development
  filmStock: string;
  recipeId: string;
  recipeName: string;
  chemistryType: 'B&W' | 'Color';
  pushPull: 'none' | 'push' | 'pull';
  notes: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  profilePhoto?: string; // base64 string
  favFilmStock?: string;
  bio?: string;
}
