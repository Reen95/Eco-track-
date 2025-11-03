import { useRef } from "react";
import { motion } from "framer-motion";
import { Download, Share2, Leaf } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import html2canvas from "html2canvas";
import { toast } from "sonner";

interface EcoScoreCardProps {
  weeklyAverage: number;
  totalSaved: number;
  topBadge?: string;
}

export const EcoScoreCard = ({ weeklyAverage, totalSaved, topBadge = "🌱" }: EcoScoreCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (!cardRef.current) return;
    
    try {
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: null,
        scale: 2,
      });
      
      const link = document.createElement("a");
      link.download = "my-eco-score.png";
      link.href = canvas.toDataURL();
      link.click();
      
      toast.success("Eco Score card downloaded!");
    } catch (error) {
      toast.error("Failed to download card");
    }
  };

  const handleShare = async () => {
    const text = `I'm tracking my carbon footprint with EcoTrack! My weekly average is ${weeklyAverage.toFixed(1)} kg CO₂/day. Join me in taking climate action! 🌍`;
    
    if (navigator.share) {
      try {
        await navigator.share({ text });
      } catch (error) {
        // User cancelled share
      }
    } else {
      navigator.clipboard.writeText(text);
      toast.success("Share text copied to clipboard!");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="space-y-4"
    >
      <div
        ref={cardRef}
        className="mx-auto max-w-md"
      >
        <Card className="overflow-hidden shadow-eco border-2 border-eco-badge/20">
          <div className="h-2 bg-gradient-eco" />
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-12 w-12 rounded-full bg-gradient-eco flex items-center justify-center">
                  <Leaf className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">EcoTrack Score</p>
                  <p className="text-lg font-bold">Eco Warrior</p>
                </div>
              </div>
              <div className="text-4xl">{topBadge}</div>
            </div>
            
            <div className="space-y-2 rounded-lg bg-muted/50 p-4">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-muted-foreground">Weekly Average</span>
                <span className="text-2xl font-bold text-primary">
                  {weeklyAverage.toFixed(1)} kg
                </span>
              </div>
              <div className="h-px bg-border" />
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-muted-foreground">CO₂ Tracked</span>
                <span className="text-lg font-semibold text-eco-badge">
                  {totalSaved.toFixed(1)} kg
                </span>
              </div>
            </div>

            <p className="text-center text-sm text-muted-foreground italic">
              "Every small action counts towards a sustainable future" 🌍
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-center gap-3">
        <Button onClick={handleDownload} variant="outline" size="sm">
          <Download className="h-4 w-4 mr-2" />
          Download
        </Button>
        <Button onClick={handleShare} size="sm">
          <Share2 className="h-4 w-4 mr-2" />
          Share
        </Button>
      </div>
    </motion.div>
  );
};
