import { Activity, Badge, EMISSION_FACTORS } from "@/types/eco";

export const calculateCO2 = (activity: Partial<Activity>): number => {
  let total = 0;

  if (activity.transport) {
    const factor = EMISSION_FACTORS[activity.transport.type];
    total += factor * activity.transport.distance;
  }

  if (activity.electricity) {
    total += EMISSION_FACTORS.electricity * activity.electricity;
  }

  if (activity.food) {
    const factor = EMISSION_FACTORS[activity.food.type];
    total += factor * activity.food.meals;
  }

  return Math.round(total * 100) / 100;
};

export const getWeeklyAverage = (activities: Activity[]): number => {
  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  
  const weekActivities = activities.filter(
    (a) => new Date(a.date) >= weekAgo
  );
  
  if (weekActivities.length === 0) return 0;
  
  const total = weekActivities.reduce((sum, a) => sum + a.totalCO2, 0);
  return Math.round((total / 7) * 100) / 100;
};

export const checkBadges = (activities: Activity[]): Badge[] => {
  const badges: Badge[] = [
    {
      id: "beginner",
      name: "Beginner Eco Hero",
      description: "Logged 3 days in a row",
      emoji: "🌱",
      earned: false,
    },
    {
      id: "explorer",
      name: "Eco Explorer",
      description: "Reduced footprint by 10%",
      emoji: "🌿",
      earned: false,
    },
    {
      id: "protector",
      name: "Planet Protector",
      description: "30 days consistent tracking",
      emoji: "🌍",
      earned: false,
    },
    {
      id: "saver",
      name: "Energy Saver",
      description: "Reduced electricity usage 5 days in a row",
      emoji: "🔋",
      earned: false,
    },
  ];

  // Check streak
  const sortedActivities = [...activities].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  
  let streak = 0;
  let currentDate = new Date();
  
  for (const activity of sortedActivities) {
    const activityDate = new Date(activity.date);
    const diffDays = Math.floor(
      (currentDate.getTime() - activityDate.getTime()) / (1000 * 60 * 60 * 24)
    );
    
    if (diffDays === streak) {
      streak++;
    } else {
      break;
    }
    currentDate = activityDate;
  }

  if (streak >= 3) {
    badges[0].earned = true;
  }
  
  if (activities.length >= 30) {
    badges[2].earned = true;
  }

  // Check reduction
  if (activities.length >= 14) {
    const recentWeek = getWeeklyAverage(activities.slice(0, 7));
    const previousWeek = getWeeklyAverage(activities.slice(7, 14));
    if (previousWeek > 0 && (previousWeek - recentWeek) / previousWeek >= 0.1) {
      badges[1].earned = true;
    }
  }

  return badges;
};
