import React, { useState } from 'react';
import Header from '@/components/Header';
import UserForm from '@/components/UserForm';
import MealPlan from '@/components/MealPlan';
import HealthTips from '@/components/HealthTips';
import HydrationTracker from '@/components/HydrationTracker';
import { MadeWithApplaa } from '@/components/made-with-applaa';
import { generateMealPlan } from '@/components/mealPlans';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Leaf, Sparkles, Users, Award } from 'lucide-react';
import { showSuccess, showError } from '@/utils/toast';

interface UserFormData {
  name: string;
  age: string;
  height: string;
  weight: string;
  activityLevel: string;
  dietaryPreference: string;
  healthGoal: string;
}

const Index = () => {
  const [showMealPlan, setShowMealPlan] = useState(false);
  const [mealPlan, setMealPlan] = useState<any>(null);
  const [userName, setUserName] = useState('');

  const handleFormSubmit = (data: UserFormData) => {
    setUserName(data.name);
    const generatedPlan = generateMealPlan(data);
    setMealPlan(generatedPlan);
    setShowMealPlan(true);
    showSuccess(`Welcome ${data.name}! Your personalized meal plan is ready! 🎉`);
  };

  const handleRegenerate = () => {
    showSuccess('Generating new meal plan for you... 🔄');
    // Simulate AI regeneration with slight variations
    if (mealPlan) {
      const newPlan = {
        ...mealPlan,
        breakfast: {
          ...mealPlan.breakfast,
          calories: mealPlan.breakfast.calories + Math.floor(Math.random() * 50 - 25)
        },
        lunch: {
          ...mealPlan.lunch,
          calories: mealPlan.lunch.calories + Math.floor(Math.random() * 50 - 25)
        },
        dinner: {
          ...mealPlan.dinner,
          calories: mealPlan.dinner.calories + Math.floor(Math.random() * 50 - 25)
        }
      };
      newPlan.totalCalories = newPlan.breakfast.calories + newPlan.lunch.calories + newPlan.dinner.calories;
      setMealPlan(newPlan);
    }
  };

  const handleSave = () => {
    showSuccess('Your meal plan has been saved! 💾');
  };

  const handleShare = () => {
    showSuccess('Sharing options will be available soon! 📤');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-orange-50">
      <Header />
      
      {/* Hero Section */}
      <section id="home" className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-green-800 mb-6">
              Eat Smart. Feel Better. Live Healthier.
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              NutriMate uses advanced AI to craft personalized diet plans tailored to your unique health goals, 
              lifestyle, and dietary preferences. Start your journey to better nutrition and balanced living today.
            </p>
            
            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
              <Card className="p-6 bg-white/80 backdrop-blur-sm border-green-100 hover:shadow-lg transition-all duration-300">
                <Leaf className="w-12 h-12 text-green-500 mx-auto mb-4" />
                <h3 className="font-semibold text-green-800 mb-2">Personalized Plans</h3>
                <p className="text-sm text-gray-600">AI-crafted meals based on your profile</p>
              </Card>
              <Card className="p-6 bg-white/80 backdrop-blur-sm border-green-100 hover:shadow-lg transition-all duration-300">
                <Sparkles className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                <h3 className="font-semibold text-green-800 mb-2">Smart Nutrition</h3>
                <p className="text-sm text-gray-600">Balanced macros and calorie tracking</p>
              </Card>
              <Card className="p-6 bg-white/80 backdrop-blur-sm border-green-100 hover:shadow-lg transition-all duration-300">
                <Users className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                <h3 className="font-semibold text-green-800 mb-2">Expert Guidance</h3>
                <p className="text-sm text-gray-600">Supportive AI nutrition coaching</p>
              </Card>
              <Card className="p-6 bg-white/80 backdrop-blur-sm border-green-100 hover:shadow-lg transition-all duration-300">
                <Award className="w-12 h-12 text-purple-500 mx-auto mb-4" />
                <h3 className="font-semibold text-green-800 mb-2">Proven Results</h3>
                <p className="text-sm text-gray-600">Achieve your wellness goals</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* User Form Section */}
      <section id="planner" className="py-16 px-4 bg-gradient-to-r from-green-50/50 to-orange-50/50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-green-800 mb-4">
              {showMealPlan ? `${userName}'s Personalized Meal Plan` : 'Create Your Personalized Plan'}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {showMealPlan 
                ? 'Your AI-generated meal plan is ready! Enjoy nutritious meals tailored to your goals.'
                : 'Tell us about yourself and let our AI create a custom nutrition plan just for you.'
              }
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            {!showMealPlan ? (
              <UserForm onSubmit={handleFormSubmit} />
            ) : (
              <MealPlan 
                mealPlan={mealPlan}
                onRegenerate={handleRegenerate}
                onSave={handleSave}
                onShare={handleShare}
              />
            )}
          </div>
        </div>
      </section>

      {/* Health Tips Section */}
      <HealthTips />

      {/* Hydration Tracker Section */}
      <HydrationTracker />

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-green-600 to-green-700">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Transform Your Health?
          </h2>
          <p className="text-green-100 mb-8 max-w-2xl mx-auto">
            Join thousands of users who have already discovered the power of personalized nutrition with NutriMate.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => document.getElementById('planner')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-green-600 hover:bg-green-50 font-semibold py-3 px-8 rounded-lg transition-all duration-200 transform hover:scale-105"
            >
              🥗 Generate My Diet Plan
            </Button>
            <Button 
              onClick={handleSave}
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-200 transform hover:scale-105"
            >
              💾 Save My Plan
            </Button>
            <Button 
              onClick={handleShare}
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-200 transform hover:scale-105"
            >
              📤 Share with My Nutritionist
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">NutriMate</h3>
              <p className="text-gray-300">
                Your AI-powered nutrition companion for a healthier lifestyle.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Features</h4>
              <ul className="space-y-2 text-gray-300">
                <li>Personalized Meal Plans</li>
                <li>Nutrition Tracking</li>
                <li>Health Tips</li>
                <li>Hydration Monitor</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-300">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-gray-300">
                <li>Newsletter</li>
                <li>Social Media</li>
                <li>Community</li>
                <li>Blog</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <MadeWithApplaa />
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;