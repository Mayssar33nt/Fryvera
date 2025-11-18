
import type { Recipe } from '../types';

// Lazily initialize the AI client to prevent startup errors if the API key isn't ready.
// The type is 'any' because we are importing the class dynamically.
let ai: any | null = null;
async function getAi() {
  if (!ai) {
    const { GoogleGenAI } = await import('@google/genai');
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return ai;
}

export const generateRecipe = async (category: string, dishName?: string): Promise<Recipe> => {
  // Use string literals for schema types to avoid a static import of the 'Type' enum.
  const recipeSchema = {
      type: 'OBJECT',
      properties: {
          title: {
            type: 'STRING',
            description: "The title of the air fryer recipe."
          },
          description: {
            type: 'STRING',
            description: "A comprehensive and highly detailed description of the dish, at least 10 lines long. It should vividly describe the flavors, textures, aroma, and why it works well in an air fryer."
          },
          ingredients: {
              type: 'ARRAY',
              items: { type: 'STRING' },
              description: "A list of ingredients with quantities."
          },
          instructions: {
              type: 'ARRAY',
              items: { type: 'STRING' },
              description: "A list of step-by-step instructions for preparing the dish."
          },
      },
      required: ["title", "description", "ingredients", "instructions"],
  };

  let prompt = `Create a delicious and easy-to-follow air fryer recipe in English`;

  if (dishName && dishName.trim().length > 0) {
     prompt += ` specifically for the dish: "${dishName}". Ensure the recipe fits the context of air frying.`;
  } else {
     prompt += ` for the category: "${category}".`;
  }

  prompt += ` IMPORTANT: The "description" field must be very extensive (at least 10 lines long). Write a rich, engaging culinary introduction that covers the flavor profile, texture contrasts (e.g., crispy outside, tender inside), serving suggestions, and why this specific recipe is a great choice.`;

  try {
    const genAI = await getAi();
    const response = await genAI.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: recipeSchema,
      }
    });

    const recipeJson = JSON.parse(response.text);
    // Basic validation to ensure the object structure is as expected.
    if (recipeJson.title && recipeJson.description && Array.isArray(recipeJson.ingredients) && Array.isArray(recipeJson.instructions)) {
      return recipeJson as Recipe;
    } else {
        throw new Error("Parsed JSON does not match Recipe structure.");
    }
  } catch (error) {
    console.error("Error generating or parsing recipe:", error);
    // Provide a user-friendly error recipe object.
    return {
      title: "Error: Could Not Generate Recipe",
      description: "There was an issue communicating with the AI or processing its response. Please try again.",
      ingredients: [],
      instructions: []
    };
  }
};

const generateSingleImage = async (prompt: string): Promise<string> => {
    const genAI = await getAi();
    const response = await genAI.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
            parts: [{ text: prompt }],
        },
        config: {
            // Use a string literal for the modality to avoid a static import.
            responseModalities: ['IMAGE'],
        },
    });

    for (const part of response.candidates?.[0]?.content?.parts ?? []) {
        if (part.inlineData) {
            const base64ImageBytes: string = part.inlineData.data;
            return `data:image/png;base64,${base64ImageBytes}`;
        }
    }
    throw new Error("No image data found in Gemini response.");
};

export const generateImages = async (recipeTitle: string): Promise<string[]> => {
  const prompts = [
    `A stunning, cinematic, realistic photo of ${recipeTitle}, styled professionally on a rustic plate.`,
    `A beautifully lit, cinematic, and realistic photograph of golden-brown ${recipeTitle}, garnished with fresh herbs.`,
    `A cinematic and realistic photo of freshly made ${recipeTitle}, with a modern black air fryer visible in the background kitchen scene.`,
    `A delicious-looking, close-up, cinematic, and realistic photo of a serving of ${recipeTitle}, with a dipping sauce on the side.`
  ];

  const imagePromises = prompts.map(prompt => generateSingleImage(prompt));
  const results = await Promise.allSettled(imagePromises);
  
  const successfulImages = results
    .filter((result): result is PromiseFulfilledResult<string> => result.status === 'fulfilled')
    .map(result => result.value);

  return successfulImages;
};
