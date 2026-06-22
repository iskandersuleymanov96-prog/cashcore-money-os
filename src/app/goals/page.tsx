"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Trash2, Target, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export default function GoalsPage() {
  const { goals, addGoal, updateGoal, removeGoal } = useStore();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", target_amount: "", current_amount: "", deadline: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.target_amount) return;
    addGoal({
      title: form.title,
      target_amount: Number(form.target_amount),
      current_amount: Number(form.current_amount) || 0,
      currency: "€",
      deadline: form.deadline || undefined,
    });
    setForm({ title: "", target_amount: "", current_amount: "", deadline: "" });
    setOpen(false);
  };

  const totalTarget = goals.reduce((s, g) => s + g.target_amount, 0);
  const totalCurrent = goals.reduce((s, g) => s + g.current_amount, 0);
  const overallProgress = totalTarget > 0 ? (totalCurrent / totalTarget) * 100 : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Financial Goals</h1>
          <p className="text-muted-foreground text-sm mt-1">Set targets and track progress</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger render={<Button className="bg-primary text-primary-foreground hover:bg-primary/90" />}>
              <Plus className="w-4 h-4 mr-2" /> New Goal
          </DialogTrigger>
          <DialogContent className="bg-card border-border">
            <DialogHeader><DialogTitle>Create Goal</DialogTitle></DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>Goal Name</Label>
                <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Emergency Fund" className="bg-secondary border-border" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Target Amount (€)</Label>
                  <Input type="number" value={form.target_amount} onChange={(e) => setForm({ ...form, target_amount: e.target.value })} placeholder="10000" className="bg-secondary border-border" />
                </div>
                <div className="space-y-2">
                  <Label>Current Amount (€)</Label>
                  <Input type="number" value={form.current_amount} onChange={(e) => setForm({ ...form, current_amount: e.target.value })} placeholder="0" className="bg-secondary border-border" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Deadline (optional)</Label>
                <Input type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} className="bg-secondary border-border" />
              </div>
              <Button type="submit" className="w-full bg-primary text-primary-foreground">Create Goal</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="glass-card border-border/50">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-muted-foreground">Overall Progress</span>
            <span className="text-sm font-medium">{overallProgress.toFixed(1)}%</span>
          </div>
          <Progress value={overallProgress} className="h-3" />
          <div className="flex items-center justify-between mt-2">
            <span className="text-xs text-muted-foreground">{formatCurrency(totalCurrent)} saved</span>
            <span className="text-xs text-muted-foreground">{formatCurrency(totalTarget)} total target</span>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {goals.map((goal, i) => {
          const progress = Math.min((goal.current_amount / goal.target_amount) * 100, 100);
          const remaining = goal.target_amount - goal.current_amount;
          return (
            <motion.div key={goal.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Card className="glass-card border-border/50 h-full">
                <CardHeader className="flex flex-row items-start justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Target className="w-4 h-4 text-primary" />
                    </div>
                    <CardTitle className="text-sm font-medium">{goal.title}</CardTitle>
                  </div>
                  <Button variant="ghost" size="icon" className="w-8 h-8 text-muted-foreground hover:text-destructive" onClick={() => removeGoal(goal.id)}>
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-bold">{formatCurrency(goal.current_amount)}</span>
                      <span className="text-sm text-muted-foreground">/ {formatCurrency(goal.target_amount)}</span>
                    </div>
                  </div>
                  <Progress value={progress} className="h-2" />
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{progress.toFixed(0)}% complete</span>
                    <span>{formatCurrency(remaining)} remaining</span>
                  </div>
                  {goal.deadline && (
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      <span>Due {goal.deadline}</span>
                    </div>
                  )}
                  <div className="flex gap-2">
                    <Button size="sm" variant="secondary" className="flex-1" onClick={() => updateGoal(goal.id, { current_amount: Math.min(goal.current_amount + 100, goal.target_amount) })}>
                      +€100
                    </Button>
                    <Button size="sm" variant="secondary" className="flex-1" onClick={() => updateGoal(goal.id, { current_amount: Math.min(goal.current_amount + 500, goal.target_amount) })}>
                      +€500
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
