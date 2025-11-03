import { motion } from "framer-motion";
import { Leaf, TrendingDown, Award, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity } from "@/types/eco";
import { getWeeklyAverage } from "@/utils/calculations";

interface DashboardProps {
  activities: Activity[];
}

export const Dashboard = ({ activities }: DashboardProps) => {
  const totalCO2 = activities.reduce((sum, a) => sum + a.totalCO2, 0);
  const weeklyAverage = getWeeklyAverage(activities);
  const todayActivity = activities.find(
    (a) => a.date === new Date().toISOString().split("T")[0]
  );

  const stats = [
    {
      title: "Total CO₂",
      value: `${totalCO2.toFixed(1)} kg`,
      icon: Leaf,
      color: "text-eco-green",
    },
    {
      title: "Weekly Average",
      value: `${weeklyAverage.toFixed(1)} kg/day`,
      icon: TrendingDown,
      color: "text-accent",
    },
    {
      title: "Today's Impact",
      value: todayActivity ? `${todayActivity.totalCO2.toFixed(1)} kg` : "No data",
      icon: Calendar,
      color: "text-primary",
    },
    {
      title: "Days Tracked",
      value: activities.length.toString(),
      icon: Award,
      color: "text-eco-badge",
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card className="shadow-card hover:shadow-eco transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
};
