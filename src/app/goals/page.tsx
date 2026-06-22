"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import { formatCurrency, exportToCSV, calculateGoalPath } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { Plus, Trash2, Target, Calendar, Inbox, Download, TrendingUp, Clock, ArrowDown, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function GoalsPage() {
  const { goals, addGoal, updateGoal, removeGoal } = useStore();
  const [open, setOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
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
          <h1 className="text-2xl font-bold tracking-tight">Цели</h1>
          <p className="text-muted-foreground text-sm mt-0.5">Ставьте цели и отслеживайте прогресс</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="border-border" onClick={() => exportToCSV(goals.map(({ id, ...rest }) => rest), "goals.csv")}>
            <Download className="w-4 h-4 mr-1.5" /> Экспорт
          </Button>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger render={<Button className="bg-primary text-primary-foreground hover:bg-primary/90" />}>
            <Plus className="w-4 h-4 mr-1.5" /> Новая цель
          </DialogTrigger>
          <DialogContent className="bg-card border-border sm:max-w-md">
            <DialogHeader><DialogTitle>Создать цель</DialogTitle></DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>Название цели</Label>
                <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Резервный фонд" className="bg-secondary border-border" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Цель (€)</Label>
                  <Input type="number" value={form.target_amount} onChange={(e) => setForm({ ...form, target_amount: e.target.value })} placeholder="10000" className="bg-secondary border-border font-mono" />
                </div>
                <div className="space-y-2">
                  <Label>Текущая сумма (€)</Label>
                  <Input type="number" value={form.current_amount} onChange={(e) => setForm({ ...form, current_amount: e.target.value })} placeholder="0" className="bg-secondary border-border font-mono" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Дедлайн (необязательно)</Label>
                <Input type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} className="bg-secondary border-border" />
              </div>
              <Button type="submit" className="w-full bg-primary text-primary-foreground">Создать цель</Button>
            </form>
          </DialogContent>
        </Dialog>
        </div>
      </div>

      {goals.length > 0 && (
        <Card className="glass-card border-border/50">
          <CardContent className="pt-4 pb-4 px-5">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs text-muted-foreground font-medium">Общий прогресс</span>
              <span className="text-xs font-medium font-mono tabular-nums">{overallProgress.toFixed(1)}%</span>
            </div>
            <Progress value={overallProgress} className="h-2" />
            <div className="flex items-center justify-between mt-2">
              <span className="text-[11px] text-muted-foreground font-mono tabular-nums">{formatCurrency(totalCurrent)} накоплено</span>
              <span className="text-[11px] text-muted-foreground font-mono tabular-nums">{formatCurrency(totalTarget)} цель</span>
            </div>
          </CardContent>
        </Card>
      )}

      {goals.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center mb-4">
            <Inbox className="w-7 h-7 text-muted-foreground" />
          </div>
          <p className="text-sm font-medium mb-1">Пока нет целей</p>
          <p className="text-xs text-muted-foreground">Создайте первую финансовую цель</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {goals.map((goal, i) => {
            const progress = Math.min((goal.current_amount / goal.target_amount) * 100, 100);
            const path = calculateGoalPath(goal.target_amount, goal.current_amount, goal.deadline);
            return (
              <motion.div key={goal.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                <Card className="glass-card border-border/50 h-full group">
                  <CardHeader className="flex flex-row items-start justify-between pb-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Target className="w-4 h-4 text-primary" />
                      </div>
                      <CardTitle className="text-sm font-medium">{goal.title}</CardTitle>
                    </div>
                    <Button variant="ghost" size="icon" className="w-7 h-7 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => setDeleteId(goal.id)}>
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-bold font-mono tabular-nums">{formatCurrency(goal.current_amount)}</span>
                      <span className="text-xs text-muted-foreground">/ {formatCurrency(goal.target_amount)}</span>
                    </div>
                    <Progress value={progress} className="h-1.5" />
                    <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                      <span className="font-mono tabular-nums">{progress.toFixed(0)}% выполнено</span>
                      <span className="font-mono tabular-nums">{formatCurrency(path.remaining)} осталось</span>
                    </div>
                    {goal.deadline && (
                      <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        <span>Дедлайн: {goal.deadline}</span>
                        <span className="text-muted-foreground/70 ml-1">({path.daysLeft} дн.)</span>
                      </div>
                    )}

                    {path.perDay > 0 && (
                      <div className="rounded-lg bg-secondary/60 border border-border/30 p-3 space-y-2">
                        <div className="flex items-center gap-1.5 text-[11px] font-medium text-primary">
                          <TrendingUp className="w-3 h-3" />
                          Путь к цели
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          <div className="text-center">
                            <div className="text-lg font-bold font-mono tabular-nums text-foreground">{formatCurrency(path.perMonth)}</div>
                            <div className="text-[10px] text-muted-foreground flex items-center justify-center gap-0.5"><Clock className="w-2.5 h-2.5" /> в месяц</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold font-mono tabular-nums text-foreground">{formatCurrency(path.perWeek)}</div>
                            <div className="text-[10px] text-muted-foreground flex items-center justify-center gap-0.5"><ArrowRight className="w-2.5 h-2.5" /> в неделю</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold font-mono tabular-nums text-foreground">{formatCurrency(path.perDay)}</div>
                            <div className="text-[10px] text-muted-foreground flex items-center justify-center gap-0.5"><ArrowDown className="w-2.5 h-2.5" /> в день</div>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex gap-2 pt-1">
                      <Button size="sm" variant="secondary" className="flex-1 text-xs" onClick={() => updateGoal(goal.id, { current_amount: Math.min(goal.current_amount + 100, goal.target_amount) })}>
                        +€100
                      </Button>
                      <Button size="sm" variant="secondary" className="flex-1 text-xs" onClick={() => updateGoal(goal.id, { current_amount: Math.min(goal.current_amount + 500, goal.target_amount) })}>
                        +€500
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}

      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={() => setDeleteId(null)}
        title="Удалить цель?"
        description="Это действие нельзя отменить."
        onConfirm={() => {
          if (deleteId) removeGoal(deleteId);
          setDeleteId(null);
        }}
      />
    </div>
  );
}
