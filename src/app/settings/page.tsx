"use client";

import { useStore } from "@/lib/store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Settings as SettingsIcon } from "lucide-react";

export default function SettingsPage() {
  const { settings } = useStore();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Настройки</h1>
        <p className="text-muted-foreground text-sm mt-1">Настройте вашу Money OS</p>
      </div>

      <Card className="glass-card border-border/50 max-w-2xl">
        <CardHeader>
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <SettingsIcon className="w-4 h-4 text-gold" /> Общие настройки
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Валюта по умолчанию</Label>
            <Input value={settings.default_currency} readOnly className="bg-secondary border-border" />
          </div>
          <div className="space-y-2">
            <Label>Целевой доход в месяц (€)</Label>
            <Input value={settings.monthly_income_target} readOnly className="bg-secondary border-border" />
          </div>
          <div className="space-y-2">
            <Label>AI Модули (Скоро)</Label>
            <div className="grid grid-cols-2 gap-3">
              {["AI Financial Coach", "AI Scenario Generator", "AI Capital Planner", "AI Wealth Assistant"].map((module) => (
                <div key={module} className="p-3 rounded-lg bg-secondary/50 border border-border">
                  <div className="text-sm font-medium">{module}</div>
                  <div className="text-xs text-muted-foreground mt-1">Скоро в v2</div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
