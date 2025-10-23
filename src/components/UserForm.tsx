import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import { User, Scale, Ruler, Activity } from 'lucide-react';

interface UserFormData {
  name: string;
  age: string;
  height: string;
  weight: string;
  activityLevel: string;
  dietaryPreference: string;
  healthGoal: string;
}

interface UserFormProps {
  onSubmit: (data: UserFormData) => void;
}

const UserForm: React.FC<UserFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<UserFormData>({
    name: '',
    age: '',
    height: '',
    weight: '',
    activityLevel: '',
    dietaryPreference: '',
    healthGoal: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleInputChange = (field: keyof UserFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Card className="p-8 bg-white/80 backdrop-blur-sm border-green-100 shadow-xl">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-green-700 font-medium">
              <User className="w-4 h-4 inline mr-2" />
              Full Name
            </Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              className="border-green-200 focus:border-green-400 focus:ring-green-400"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="age" className="text-green-700 font-medium">
              Age
            </Label>
            <Input
              id="age"
              type="number"
              value={formData.age}
              onChange={(e) => handleInputChange('age', e.target.value)}
              className="border-green-200 focus:border-green-400 focus:ring-green-400"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="height" className="text-green-700 font-medium">
              <Ruler className="w-4 h-4 inline mr-2" />
              Height (cm)
            </Label>
            <Input
              id="height"
              type="number"
              value={formData.height}
              onChange={(e) => handleInputChange('height', e.target.value)}
              className="border-green-200 focus:border-green-400 focus:ring-green-400"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="weight" className="text-green-700 font-medium">
              <Scale className="w-4 h-4 inline mr-2" />
              Weight (kg)
            </Label>
            <Input
              id="weight"
              type="number"
              value={formData.weight}
              onChange={(e) => handleInputChange('weight', e.target.value)}
              className="border-green-200 focus:border-green-400 focus:ring-green-400"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="activityLevel" className="text-green-700 font-medium">
            <Activity className="w-4 h-4 inline mr-2" />
            Activity Level
          </Label>
          <Select value={formData.activityLevel} onValueChange={(value) => handleInputChange('activityLevel', value)}>
            <SelectTrigger className="border-green-200 focus:border-green-400 focus:ring-green-400">
              <SelectValue placeholder="Select your activity level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="sedentary">Sedentary (Little to no exercise)</SelectItem>
              <SelectItem value="light">Light (1-3 days/week)</SelectItem>
              <SelectItem value="moderate">Moderate (3-5 days/week)</SelectItem>
              <SelectItem value="active">Active (6-7 days/week)</SelectItem>
              <SelectItem value="very-active">Very Active (Hard exercise daily)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="dietaryPreference" className="text-green-700 font-medium">
            Dietary Preference
          </Label>
          <Select value={formData.dietaryPreference} onValueChange={(value) => handleInputChange('dietaryPreference', value)}>
            <SelectTrigger className="border-green-200 focus:border-green-400 focus:ring-green-400">
              <SelectValue placeholder="Select your dietary preference" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="vegetarian">Vegetarian</SelectItem>
              <SelectItem value="non-vegetarian">Non-Vegetarian</SelectItem>
              <SelectItem value="vegan">Vegan</SelectItem>
              <SelectItem value="pescatarian">Pescatarian</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="healthGoal" className="text-green-700 font-medium">
            Health Goal
          </Label>
          <Select value={formData.healthGoal} onValueChange={(value) => handleInputChange('healthGoal', value)}>
            <SelectTrigger className="border-green-200 focus:border-green-400 focus:ring-green-400">
              <SelectValue placeholder="Select your health goal" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="weight-loss">Weight Loss</SelectItem>
              <SelectItem value="muscle-gain">Muscle Gain</SelectItem>
              <SelectItem value="maintenance">Maintenance</SelectItem>
              <SelectItem value="improve-energy">Improve Energy</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button 
          type="submit" 
          className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-3 rounded-lg transition-all duration-200 transform hover:scale-105"
        >
          Generate My Diet Plan
        </Button>
      </form>
    </Card>
  );
};

export default UserForm;