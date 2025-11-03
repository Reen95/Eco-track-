export interface Activity {
  id: string;
  date: string;
  transport?: {
    type: "car" | "bus" | "bike" | "walk";
    distance: number;
  };
  electricity?: number;
  food?: {
    type: "meat" | "vegetarian" | "vegan";
    meals: number;
  };
  totalCO2: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  emoji: string;
  earned: boolean;
  earnedDate?: string;
}

export interface EcoStats {
  totalCO2: number;
  weeklyAverage: number;
  dailyActivities: Activity[];
  badges: Badge[];
}

export const EMISSION_FACTORS = {
  car: 0.21, // kg CO₂ per km
  bus: 0.10, // kg CO₂ per km
  bike: 0,
  walk: 0,
  electricity: 0.43, // kg CO₂ per kWh
  meat: 5.0, // kg CO₂ per meal
  vegetarian: 2.0, // kg CO₂ per meal
  vegan: 1.5, // kg CO₂ per meal
};
