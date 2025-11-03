import { useState, useEffect } from "react";
import { Layout } from "@/components/Layout";
import { Dashboard } from "@/components/Dashboard";
import { ActivityForm } from "@/components/ActivityForm";
import { BadgeDisplay } from "@/components/BadgeDisplay";
import { SdgSection } from "@/components/SdgSection";
import { EcoScoreCard } from "@/components/EcoScoreCard";
import { Activity } from "@/types/eco";
import { checkBadges, getWeeklyAverage } from "@/utils/calculations";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart3, Home, Plus, Award, BookOpen } from "lucide-react";

const Index = () => {
  const [activities, setActivities] = useState<Activity[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("ecotrack-activities");
    if (saved) {
      setActivities(JSON.parse(saved));
    }
  }, []);

  const handleAddActivity = (activity: Activity) => {
    const newActivities = [...activities, activity];
    setActivities(newActivities);
    localStorage.setItem("ecotrack-activities", JSON.stringify(newActivities));
  };

  const badges = checkBadges(activities);
  const totalCO2 = activities.reduce((sum, a) => sum + a.totalCO2, 0);
  const weeklyAverage = getWeeklyAverage(activities);
  const topBadge = badges.find((b) => b.earned)?.emoji || "🌱";

  return (
    <Layout>
      <div className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">
            Track Your Carbon Footprint
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Monitor your daily environmental impact, earn rewards for sustainable habits, and contribute to SDG 13: Climate Action.
          </p>
        </div>

        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="dashboard" className="gap-2">
              <Home className="h-4 w-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </TabsTrigger>
            <TabsTrigger value="log" className="gap-2">
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Log</span>
            </TabsTrigger>
            <TabsTrigger value="badges" className="gap-2">
              <Award className="h-4 w-4" />
              <span className="hidden sm:inline">Badges</span>
            </TabsTrigger>
            <TabsTrigger value="learn" className="gap-2">
              <BookOpen className="h-4 w-4" />
              <span className="hidden sm:inline">Learn</span>
            </TabsTrigger>
            <TabsTrigger value="share" className="gap-2">
              <BarChart3 className="h-4 w-4" />
              <span className="hidden sm:inline">Share</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <Dashboard activities={activities} />
            {activities.length === 0 && (
              <div className="text-center py-12 space-y-4">
                <div className="mx-auto w-24 h-24 rounded-full bg-eco-light/20 flex items-center justify-center">
                  <Plus className="h-12 w-12 text-eco-green" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Start Your Eco Journey</h3>
                  <p className="text-muted-foreground mb-4">
                    Log your first activity to begin tracking your carbon footprint
                  </p>
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="log">
            <ActivityForm onAddActivity={handleAddActivity} />
          </TabsContent>

          <TabsContent value="badges">
            <BadgeDisplay badges={badges} />
          </TabsContent>

          <TabsContent value="learn">
            <SdgSection />
          </TabsContent>

          <TabsContent value="share">
            <EcoScoreCard
              weeklyAverage={weeklyAverage}
              totalSaved={totalCO2}
              topBadge={topBadge}
            />
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default Index;
