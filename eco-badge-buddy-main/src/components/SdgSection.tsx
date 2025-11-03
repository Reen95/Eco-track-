import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Globe, Target, Users, Leaf } from "lucide-react";

export const SdgSection = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      <Card className="shadow-card bg-gradient-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-primary" />
            SDG 13: Climate Action
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground">
            The UN's Sustainable Development Goal 13 focuses on taking urgent action to combat climate change and its impacts.
          </p>
          
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="flex items-start gap-3 rounded-lg border border-border bg-background/50 p-3">
              <Target className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-sm mb-1">Personal Impact</h4>
                <p className="text-xs text-muted-foreground">
                  Every small change in your daily habits contributes to reducing global emissions
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 rounded-lg border border-border bg-background/50 p-3">
              <Users className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-sm mb-1">Collective Action</h4>
                <p className="text-xs text-muted-foreground">
                  When millions track and reduce their footprint, we create lasting change
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 rounded-lg border border-border bg-background/50 p-3">
              <Leaf className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-sm mb-1">Sustainable Future</h4>
                <p className="text-xs text-muted-foreground">
                  Your choices today shape a healthier planet for generations to come
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-eco-badge/30 bg-eco-light/10 p-4">
            <h4 className="font-semibold mb-2 text-sm">How You're Contributing:</h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <span className="text-eco-badge">✓</span>
                Reducing car trips lowers transportation emissions
              </li>
              <li className="flex items-center gap-2">
                <span className="text-eco-badge">✓</span>
                Plant-based meals have 60% lower carbon footprint
              </li>
              <li className="flex items-center gap-2">
                <span className="text-eco-badge">✓</span>
                Energy conservation reduces fossil fuel dependency
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
