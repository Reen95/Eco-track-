import { useState } from "react";
import { motion } from "framer-motion";
import { Car, Zap, Utensils, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Activity } from "@/types/eco";
import { calculateCO2 } from "@/utils/calculations";
import { toast } from "sonner";

interface ActivityFormProps {
  onAddActivity: (activity: Activity) => void;
}

export const ActivityForm = ({ onAddActivity }: ActivityFormProps) => {
  const [transportType, setTransportType] = useState<"car" | "bus" | "bike" | "walk">("car");
  const [distance, setDistance] = useState("");
  const [electricity, setElectricity] = useState("");
  const [foodType, setFoodType] = useState<"meat" | "vegetarian" | "vegan">("vegetarian");
  const [meals, setMeals] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const activityData: Partial<Activity> = {};
    
    if (distance) {
      activityData.transport = {
        type: transportType,
        distance: parseFloat(distance),
      };
    }

    if (electricity) {
      activityData.electricity = parseFloat(electricity);
    }

    if (meals) {
      activityData.food = {
        type: foodType,
        meals: parseInt(meals),
      };
    }

    const totalCO2 = calculateCO2(activityData);

    const newActivity: Activity = {
      id: Date.now().toString(),
      date: new Date().toISOString().split("T")[0],
      ...activityData,
      totalCO2,
    };

    onAddActivity(newActivity);
    
    // Reset form
    setDistance("");
    setElectricity("");
    setMeals("");
    
    toast.success("Activity logged successfully!", {
      description: `Your CO₂ footprint: ${totalCO2.toFixed(2)} kg`,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5 text-primary" />
            Log Today's Activities
          </CardTitle>
          <CardDescription>
            Track your daily carbon footprint from transportation, energy, and food
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Transport */}
            <div className="space-y-3">
              <Label className="flex items-center gap-2 text-base">
                <Car className="h-4 w-4 text-primary" />
                Transportation
              </Label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="transport-type" className="text-sm text-muted-foreground">
                    Type
                  </Label>
                  <Select value={transportType} onValueChange={(v: any) => setTransportType(v)}>
                    <SelectTrigger id="transport-type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="car">🚗 Car</SelectItem>
                      <SelectItem value="bus">🚌 Bus</SelectItem>
                      <SelectItem value="bike">🚴 Bike</SelectItem>
                      <SelectItem value="walk">🚶 Walk</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="distance" className="text-sm text-muted-foreground">
                    Distance (km)
                  </Label>
                  <Input
                    id="distance"
                    type="number"
                    step="0.1"
                    value={distance}
                    onChange={(e) => setDistance(e.target.value)}
                    placeholder="0"
                  />
                </div>
              </div>
            </div>

            {/* Electricity */}
            <div className="space-y-3">
              <Label className="flex items-center gap-2 text-base">
                <Zap className="h-4 w-4 text-primary" />
                Electricity Usage
              </Label>
              <div>
                <Label htmlFor="electricity" className="text-sm text-muted-foreground">
                  kWh used
                </Label>
                <Input
                  id="electricity"
                  type="number"
                  step="0.1"
                  value={electricity}
                  onChange={(e) => setElectricity(e.target.value)}
                  placeholder="0"
                />
              </div>
            </div>

            {/* Food */}
            <div className="space-y-3">
              <Label className="flex items-center gap-2 text-base">
                <Utensils className="h-4 w-4 text-primary" />
                Food Consumption
              </Label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="food-type" className="text-sm text-muted-foreground">
                    Meal Type
                  </Label>
                  <Select value={foodType} onValueChange={(v: any) => setFoodType(v)}>
                    <SelectTrigger id="food-type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="meat">🥩 Meat</SelectItem>
                      <SelectItem value="vegetarian">🥗 Vegetarian</SelectItem>
                      <SelectItem value="vegan">🌱 Vegan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="meals" className="text-sm text-muted-foreground">
                    Number of Meals
                  </Label>
                  <Input
                    id="meals"
                    type="number"
                    value={meals}
                    onChange={(e) => setMeals(e.target.value)}
                    placeholder="0"
                  />
                </div>
              </div>
            </div>

            <Button type="submit" className="w-full">
              Calculate & Save
            </Button>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
};
