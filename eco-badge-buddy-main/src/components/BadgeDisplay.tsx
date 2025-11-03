import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/types/eco";
import { Award } from "lucide-react";

interface BadgeDisplayProps {
  badges: Badge[];
}

export const BadgeDisplay = ({ badges }: BadgeDisplayProps) => {
  const earnedBadges = badges.filter((b) => b.earned);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5 text-eco-badge" />
            Your Eco Badges
          </CardTitle>
          <CardDescription>
            Earn badges by maintaining eco-friendly habits
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <AnimatePresence>
              {badges.map((badge, index) => (
                <motion.div
                  key={badge.id}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex flex-col items-center gap-2 rounded-lg border p-4 text-center ${
                    badge.earned
                      ? "border-eco-badge bg-eco-light/10"
                      : "border-border bg-muted/50 opacity-50"
                  }`}
                >
                  <motion.div
                    className="text-4xl"
                    animate={badge.earned ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ duration: 0.5 }}
                  >
                    {badge.emoji}
                  </motion.div>
                  <div>
                    <p className="text-sm font-semibold">{badge.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {badge.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          {earnedBadges.length === 0 && (
            <p className="mt-4 text-center text-sm text-muted-foreground">
              Keep logging activities to earn your first badge!
            </p>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
};
