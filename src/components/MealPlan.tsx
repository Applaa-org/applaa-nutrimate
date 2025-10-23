import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { RefreshCw, Share2, Download } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Meal {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  portion: string;
  ingredients: string[];
  emoji: string;
}

interface MealPlan {
  breakfast: Meal;
  lunch: Meal;
  dinner: Meal;
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
}

interface MealPlanProps {
  mealPlan: MealPlan;
  onRegenerate: () => void;
  onSave: () => void;
  onShare: () => void;
}

const MealPlan: React.FC<MealPlanProps> = ({ mealPlan, onRegenerate, onSave, onShare }) => {
  const MealCard = ({ meal, title }: { meal: Meal; title: string }) => (
    <Card className="p-6 bg-white/80 backdrop-blur-sm border-green-100 hover:shadow-lg transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-green-800 flex items-center">
          <span className="text-2xl mr-3">{meal.emoji}</span>
          {title}
        </h3>
        <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">
          {meal.calories} cal
        </Badge>
      </div>
      
      <div className="space-y-3">
        <h4 className="font-medium text-gray-800">{meal.name}</h4>
        <p className="text-sm text-gray-600">{meal.portion}</p>
        
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="text-center p-2 bg-green-50 rounded">
            <div className="font-medium text-green-700">{meal.protein}g</div>
            <div className="text-green-600">Protein</div>
          </div>
          <div className="text-center p-2 bg-orange-50 rounded">
            <div className="font-medium text-orange-700">{meal.carbs}g</div>
            <div className="text-orange-600">Carbs</div>
          </div>
          <div className="text-center p-2 bg-yellow-50 rounded">
            <div className="font-medium text-yellow-700">{meal.fat}g</div>
            <div className="text-yellow-600">Fat</div>
          </div>
        </div>

        <div className="pt-3">
          <p className="text-sm font-medium text-gray-700 mb-2">Ingredients:</p>
          <div className="flex flex-wrap gap-1">
            {meal.ingredients.map((ingredient, index) => (
              <Badge key={index} variant="outline" className="text-xs border-green-200 text-green-700">
                {ingredient}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-green-800 mb-2">Your Personalized Meal Plan</h2>
        <p className="text-gray-600">AI-crafted nutrition plan based on your profile</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <MealCard meal={mealPlan.breakfast} title="Breakfast" />
        <MealCard meal={mealPlan.lunch} title="Lunch" />
        <MealCard meal={mealPlan.dinner} title="Dinner" />
      </div>

      {/* Nutrition Summary */}
      <Card className="p-6 bg-gradient-to-r from-green-50 to-orange-50 border-green-200">
        <h3 className="text-lg font-semibold text-green-800 mb-4">Daily Nutrition Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="p-3 bg-white rounded-lg shadow-sm">
            <div className="text-2xl font-bold text-green-600">{mealPlan.totalCalories}</div>
            <div className="text-sm text-gray-600">Total Calories</div>
          </div>
          <div className="p-3 bg-white rounded-lg shadow-sm">
            <div className="text-2xl font-bold text-green-600">{mealPlan.totalProtein}g</div>
            <div className="text-sm text-gray-600">Protein</div>
          </div>
          <div className="p-3 bg-white rounded-lg shadow-sm">
            <div className="text-2xl font-bold text-orange-600">{mealPlan.totalCarbs}g</div>
            <div className="text-sm text-gray-600">Carbs</div>
          </div>
          <div className="p-3 bg-white rounded-lg shadow-sm">
            <div className="text-2xl font-bold text-yellow-600">{mealPlan.totalFat}g</div>
            <div className="text-sm text-gray-600">Fat</div>
          </div>
        </div>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button 
          onClick={onRegenerate}
          className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Regenerate Plan
        </Button>
        <Button 
          onClick={onSave}
          className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center"
        >
          <Download className="w-4 h-4 mr-2" />
          Save My Plan
        </Button>
        <Button 
          onClick={onShare}
          className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center"
        >
          <Share2 className="w-4 h-4 mr-2" />
          Share with Nutritionist
        </Button>
      </div>
    </div>
  );
};

export default MealPlan;