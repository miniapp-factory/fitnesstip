"use client";

import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const tips = [
  "Start your day with a 10-minute brisk walk to boost circulation.",
  "Incorporate 5 minutes of stretching before workouts to prevent injury.",
  "Stay hydrated: aim for at least 2 liters of water daily.",
  "Add a protein source to every meal to aid muscle recovery.",
  "Take short breaks every hour to stand and move if you sit for long periods.",
];

export function FitnessTip() {
  const [tip, setTip] = useState<string>("");

  useEffect(() => {
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    setTip(randomTip);
  }, []);

  const refreshTip = () => {
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    setTip(randomTip);
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Daily Fitness Tip</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription>{tip}</CardDescription>
        <div className="mt-4 flex justify-end">
          <Button variant="outline" onClick={refreshTip}>
            New Tip
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
