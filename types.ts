
export interface RecipeCategory {
  id: string;
  name: string;
}

export interface Recipe {
  title: string;
  description: string;
  ingredients: string[];
  instructions: string[];
}
