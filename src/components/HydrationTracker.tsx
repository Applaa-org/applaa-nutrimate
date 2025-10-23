import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Droplets, Plus, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

const HydrationTracker: React.FC = () => {
  const [waterGlasses, setWaterGlasses] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const targetGlasses = 8;
  const glasses = Array.from({ length: targetGlasses }, (_, i) => i);

  const addWater = () => {
    if (waterGlasses < targetGlasses) {
      setIsAnimating(true);
      setTimeout(() => {
        setWaterGlasses(prev => prev + 1);
        setIsAnimating(false);
      }, 200);
    }
  };

  const resetWater = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setWaterGlasses(0);
      setIsAnimating(false);
    }, 200);
  };

  const getMotivationalMessage = () => {
    if (waterGlasses === 0) return "Start your hydration journey! 💧";
    if (waterGlasses < 4) return "Great start! Keep going! 🌊";
    if (waterGlasses < 8) return "You're doing amazing! Almost there! 💪";
    return "Congratulations! You've reached your goal! 🎉";
  };

  return (
    <section id="hydration" className="py-16 bg-gradient-to-br from-blue-50 to-green-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-green-800 mb-4">Hydration Tracker</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Stay hydrated throughout the day. Track your water intake with our interactive tracker!
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="p-8 bg-white/80 backdrop-blur-sm border-blue-100">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center mb-4">
                <Droplets className="w-8 h-8 text-blue-500 mr-2" />
                <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                  Daily Goal: {targetGlasses} glasses
                </div>
              </div>
              <div className="text-4xl font-bold text-blue-600 mb-2">
                {waterGlasses} / {targetGlasses}
              </div>
              <p className="text-lg text-gray-700">{getMotivationalMessage()}</p>
            </div>

            {/* Water Glasses Grid */}
            <div className="grid grid-cols-4 md:grid-cols-8 gap-4 mb-8">
              {glasses.map((index) => (
                <button
                  key={index}
                  onClick={addWater}
                  disabled={index < waterGlasses}
                  className={cn(
                    "relative w-16 h-20 rounded-lg transition-all duration-300 transform hover:scale-105",
                    index < waterGlasses 
                      ? "bg-gradient-to-b from-blue-400 to-blue-600 shadow-lg" 
                      : "bg-gray-200 hover:bg-gray-300",
                    isAnimating && "animate-pulse"
                  )}
                >
                  <div className={cn(
                    "absolute inset-0 rounded-lg transition-all duration-300",
                    index < waterGlasses && "bg-gradient-to-t from-blue-300/50 to-transparent"
                  )}>
                    <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2">
                      <Droplets className={cn(
                        "w-4 h-4",
                        index < waterGlasses ? "text-white" : "text-gray-400"
                      )} />
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-3 mb-6">
              <div 
                className="bg-gradient-to-r from-blue-400 to-blue-600 h-3 rounded-full transition-all duration-500"
                style={{ width: `${(waterGlasses / targetGlasses) * 100}%` }}
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={addWater}
                disabled={waterGlasses >= targetGlasses}
                className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Glass
              </Button>
              <Button 
                onClick={resetWater}
                variant="outline"
                className="border-green-300 text-green-700 hover:bg-green-50 font-semibold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default HydrationTracker;