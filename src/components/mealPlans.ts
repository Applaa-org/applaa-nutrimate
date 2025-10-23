export interface Meal {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  portion: string;
  ingredients: string[];
  emoji: string;
}

export interface MealPlan {
  breakfast: Meal;
  lunch: Meal;
  dinner: Meal;
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
}

export const generateMealPlan = (userData: any): MealPlan => {
  const dietaryPreference = userData.dietaryPreference;
  const healthGoal = userData.healthGoal;
  
  // Base meal templates based on dietary preference
  const mealTemplates = {
    vegetarian: {
      breakfast: [
        {
          name: "Greek Yogurt Parfait with Berries",
          calories: 320,
          protein: 15,
          carbs: 45,
          fat: 8,
          portion: "1 cup Greek yogurt + 1/2 cup mixed berries + 2 tbsp granola",
          ingredients: ["Greek yogurt", "Mixed berries", "Granola", "Honey"],
          emoji: "🥣"
        },
        {
          name: "Avocado Toast with Poached Egg",
          calories: 380,
          protein: 12,
          carbs: 35,
          fat: 22,
          portion: "2 slices whole grain bread + 1/2 avocado + 1 egg",
          ingredients: ["Whole grain bread", "Avocado", "Egg", "Cherry tomatoes"],
          emoji: "🥑"
        }
      ],
      lunch: [
        {
          name: "Quinoa Buddha Bowl",
          calories: 450,
          protein: 18,
          carbs: 55,
          fat: 16,
          portion: "1 cup quinoa + roasted vegetables + tahini dressing",
          ingredients: ["Quinoa", "Chickpeas", "Sweet potato", "Kale", "Tahini"],
          emoji: "🥗"
        },
        {
          name: "Mediterranean Lentil Salad",
          calories: 420,
          protein: 16,
          carbs: 48,
          fat: 18,
          portion: "1.5 cups lentil salad with feta and olives",
          ingredients: ["Green lentils", "Feta cheese", "Cucumber", "Olives", "Olive oil"],
          emoji: "🥙"
        }
      ],
      dinner: [
        {
          name: "Vegetable Stir-fry with Brown Rice",
          calories: 480,
          protein: 14,
          carbs: 62,
          fat: 18,
          portion: "1.5 cups stir-fry + 3/4 cup brown rice",
          ingredients: ["Brown rice", "Broccoli", "Bell peppers", "Tofu", "Soy sauce"],
          emoji: "🍚"
        },
        {
          name: "Spinach and Mushroom Pasta",
          calories: 520,
          protein: 16,
          carbs: 68,
          fat: 20,
          portion: "1.5 cups whole wheat pasta with vegetables",
          ingredients: ["Whole wheat pasta", "Spinach", "Mushrooms", "Garlic", "Olive oil"],
          emoji: "🍝"
        }
      ]
    },
    "non-vegetarian": {
      breakfast: [
        {
          name: "Protein-Packed Omelet",
          calories: 350,
          protein: 25,
          carbs: 12,
          fat: 22,
          portion: "3-egg omelet with vegetables and cheese",
          ingredients: ["Eggs", "Bell peppers", "Cheese", "Spinach", "Olive oil"],
          emoji: "🍳"
        },
        {
          name: "Smoked Salmon Bagel",
          calories: 420,
          protein: 22,
          carbs: 35,
          fat: 20,
          portion: "Whole grain bagel with salmon and cream cheese",
          ingredients: ["Whole grain bagel", "Smoked salmon", "Cream cheese", "Capers"],
          emoji: "🥯"
        }
      ],
      lunch: [
        {
          name: "Grilled Chicken Salad",
          calories: 380,
          protein: 35,
          carbs: 20,
          fat: 18,
          portion: "4 oz grilled chicken over mixed greens",
          ingredients: ["Chicken breast", "Mixed greens", "Cherry tomatoes", "Avocado", "Balsamic vinegar"],
          emoji: "🥗"
        },
        {
          name: "Turkey and Vegetable Wrap",
          calories: 410,
          protein: 28,
          carbs: 32,
          fat: 16,
          portion: "Whole wheat wrap with lean turkey and vegetables",
          ingredients: ["Whole wheat tortilla", "Turkey breast", "Lettuce", "Tomato", "Hummus"],
          emoji: "🌯"
        }
      ],
      dinner: [
        {
          name: "Baked Salmon with Quinoa",
          calories: 480,
          protein: 32,
          carbs: 35,
          fat: 22,
          portion: "5 oz salmon with 3/4 cup quinoa and vegetables",
          ingredients: ["Salmon fillet", "Quinoa", "Asparagus", "Lemon", "Olive oil"],
          emoji: "🐟"
        },
        {
          name: "Lean Beef Stir-fry",
          calories: 520,
          protein: 38,
          carbs: 28,
          fat: 24,
          portion: "4 oz lean beef with mixed vegetables and brown rice",
          ingredients: ["Lean beef", "Brown rice", "Broccoli", "Carrots", "Ginger"],
          emoji: "🥩"
        }
      ]
    },
    vegan: {
      breakfast: [
        {
          name: "Overnight Oats with Chia",
          calories: 340,
          protein: 12,
          carbs: 48,
          fat: 14,
          portion: "1 cup overnight oats with almond milk and fruits",
          ingredients: ["Rolled oats", "Almond milk", "Chia seeds", "Banana", "Berries"],
          emoji: "🥣"
        },
        {
          name: "Tofu Scramble",
          calories: 320,
          protein: 20,
          carbs: 18,
          fat: 18,
          portion: "Tofu scramble with vegetables and whole grain toast",
          ingredients: ["Tofu", "Turmeric", "Spinach", "Mushrooms", "Whole grain bread"],
          emoji: "🍞"
        }
      ],
      lunch: [
        {
          name: "Chickpea Buddha Bowl",
          calories: 460,
          protein: 18,
          carbs: 58,
          fat: 16,
          portion: "Chickpeas, quinoa, and roasted vegetables",
          ingredients: ["Chickpeas", "Quinoa", "Sweet potato", "Kale", "Tahini"],
          emoji: "🥗"
        },
        {
          name: "Lentil and Vegetable Curry",
          calories: 440,
          protein: 16,
          carbs: 52,
          fat: 18,
          portion: "1.5 cups red lentil curry with brown rice",
          ingredients: ["Red lentils", "Coconut milk", "Spinach", "Tomatoes", "Brown rice"],
          emoji: "🍛"
        }
      ],
      dinner: [
        {
          name: "Black Bean Tacos",
          calories: 480,
          protein: 16,
          carbs: 64,
          fat: 16,
          portion: "3 corn tortillas with black beans and vegetables",
          ingredients: ["Corn tortillas", "Black beans", "Avocado", "Salsa", "Lettuce"],
          emoji: "🌮"
        },
        {
          name: "Stuffed Bell Peppers",
          calories: 420,
          protein: 14,
          carbs: 48,
          fat: 18,
          portion: "2 bell peppers stuffed with quinoa and vegetables",
          ingredients: ["Bell peppers", "Quinoa", "Tomatoes", "Zucchini", "Nutritional yeast"],
          emoji: "🫑"
        }
      ]
    }
  };

  // Select random meals based on dietary preference
  const preference = dietaryPreference || 'vegetarian';
  const templates = mealTemplates[preference as keyof typeof mealTemplates] || mealTemplates.vegetarian;
  
  const breakfast = templates.breakfast[Math.floor(Math.random() * templates.breakfast.length)];
  const lunch = templates.lunch[Math.floor(Math.random() * templates.lunch.length)];
  const dinner = templates.dinner[Math.floor(Math.random() * templates.dinner.length)];

  // Adjust calories based on health goal
  // Adjust calories based on health goal
  const calorieMultiplier = healthGoal === 'weight-loss' ? 0.8 : healthGoal === 'muscle-gain' ? 1.2 : 1;
  
  const adjustedBreakfast = {
    ...breakfast,
    calories: Math.round(breakfast.calories * calorieMultiplier)
  };
  
  const adjustedLunch = {
    ...lunch,
    calories: Math.round(lunch.calories * calorieMultiplier)
  };
  
  const adjustedDinner = {
    ...dinner,
    calories: Math.round(dinner.calories * calorieMultiplier)
  };

  return {
    breakfast: adjustedBreakfast,
    lunch: adjustedLunch,
    dinner: adjustedDinner,
    totalCalories: adjustedBreakfast.calories + adjustedLunch.calories + adjustedDinner.calories,
    totalProtein: adjustedBreakfast.protein + adjustedLunch.protein + adjustedDinner.protein,
    totalCarbs: adjustedBreakfast.carbs + adjustedLunch.carbs + adjustedDinner.carbs,
    totalFat: adjustedBreakfast.fat + adjustedLunch.fat + adjustedDinner.fat
  };
};

export const mealPlanTemplates = [
  {
    id: 1,
    name: "Balanced Nutrition",
    description: "Perfect for maintaining overall health and wellness",
    icon: "⚖️"
  },
  {
    id: 2,
    name: "Weight Management",
    description: "Carefully portioned meals for healthy weight goals",
    icon: "🎯"
  },
  {
    id: 3,
    name: "Active Lifestyle",
    description: "Energizing meals for active individuals",
    icon: "💪"
  },
  {
    id: 4,
    name: "Plant-Based Focus",
    description: "Nutrient-rich plant-based meal options",
    icon: "🌱"
  }
];