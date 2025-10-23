import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Heart, Droplets, Zap, Sun, Moon, Coffee } from 'lucide-react';

const healthTips = [
  { icon: Droplets, text: "Drink at least 8 glasses of water today for better hydration and energy!", color: "text-blue-600" },
  { icon: Heart, text: "Add a handful of colorful vegetables to your lunch for extra nutrients.", color: "text-red-600" },
  { icon: Zap, text: "Take a 10-minute walk after meals to boost digestion and metabolism.", color: "text-yellow-600" },
  { icon: Sun, text: "Start your day with a protein-rich breakfast to maintain steady energy.", color: "text-orange-600" },
  { icon: Moon, text: "Aim for 7-9 hours of quality sleep to support your wellness goals.", color: "text-purple-600" },
  { icon: Coffee, text: "Replace sugary drinks with herbal teas or infused water.", color: "text-green-600" },
  { icon: Heart, text: "Practice mindful eating - chew slowly and enjoy every bite!", color: "text-pink-600" },
  { icon: Zap, text: "Include healthy fats like avocados and nuts in your daily meals.", color: "text-indigo-600" },
  { icon: Sun, text: "Eat the rainbow - different colored foods provide different nutrients!", color: "text-yellow-600" },
  { icon: Droplets, text: "Start each morning with a glass of warm lemon water.", color: "text-blue-600" }
];

const HealthTips: React.FC = () => {
  const [currentTip, setCurrentTip] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentTip((prev) => (prev + 1) % healthTips.length);
        setIsAnimating(false);
      }, 300);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const currentTipData = healthTips[currentTip];
  const Icon = currentTipData.icon;

  return (
    <section id="tips" className="py-16 bg-gradient-to-br from-green-50 to-orange-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-green-800 mb-4">Daily Health Tips</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Small changes lead to big results. Let NutriMate guide you with personalized wellness advice.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className={cn(
            "p-8 bg-white/80 backdrop-blur-sm border-green-100 transition-all duration-300",
            isAnimating ? "opacity-0 transform scale-95" : "opacity-100 transform scale-100"
          )}>
            <div className="flex items-center justify-center mb-6">
              <div className={cn(
                "w-16 h-16 rounded-full flex items-center justify-center",
                "bg-gradient-to-r from-green-100 to-orange-100"
              )}>
                <Icon className={cn("w-8 h-8", currentTipData.color)} />
              </div>
            </div>
            
            <div className="text-center">
              <Badge className="mb-4 bg-green-100 text-green-800 hover:bg-green-100">
                Tip of the Moment
              </Badge>
              <p className="text-lg text-gray-800 font-medium leading-relaxed">
                {currentTipData.text}
              </p>
            </div>
          </Card>

          <div className="flex justify-center mt-8 space-x-2">
            {healthTips.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTip(index)}
                className={cn(
                  "w-3 h-3 rounded-full transition-all duration-200",
                  index === currentTip ? "bg-green-500" : "bg-gray-300 hover:bg-gray-400"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HealthTips;