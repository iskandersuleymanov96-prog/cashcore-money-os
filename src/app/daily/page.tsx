"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import { exportToCSV } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { Plus, Trash2, CheckSquare, Flame, Clock, Inbox, Download } from "lucide-react";
import { motion } from "framer-motion";

export default function DailyActionsPage() {
  const { dailyActions, toggleDailyAction, addDailyAction, removeDailyAction } = useStore();
  const [open, setOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [form, setForm] = useState({ title: "", category: "business" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title) return;
    const today = new Date().toISOString().slice(0, 10);
    addDailyAction({
      title: form.title,
      category: form.category,
      completed: false,
      date: today,
    });
    setForm({ title: "", category: "business" });
    setOpen(false);
  };

  const today = new Date().toISOString().slice(0, 10);
  const todayActions = dailyActions.filter((a) => a.date === today);
  const completedCount = todayActions.filter((a) => a.completed).length;
  const totalCount = todayActions.length;
  const completionRate = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  const categories = [
    { value: "business", label: "Business", color: "#22C55E" },
    { value: "content", label: "Content", color: "#D4AF37" },
    { value: "finance", label: "Finance", color: "#3B82F6" },
    { value: "marketing", label: "Marketing", color: "#A855F7" },
    { value: "personal", label: "Personal", color: "#EC4899" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Daily Actions</h1>
          <p className="text-muted-foreground text-sm mt-0.5">Execute actions that grow your capital</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="border-border" onClick={() => exportToCSV(dailyActions.map(({ id, ...rest }) => rest), "daily-actions.csv")}>
            <Download className="w-4 h-4 mr-1.5" /> Export
          </Button>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger render={<Button className="bg-primary text-primary-foreground hover:bg-primary/90" />}>
            <Plus className="w-4 h-4 mr-1.5" /> Add Action
          </DialogTrigger>
          <DialogContent className="bg-card border-border sm:max-w-md">
            <DialogHeader><DialogTitle>New Action</DialogTitle></DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>Action</Label>
                <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Send 10 cold emails" className="bg-secondary border-border" />
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <div className="flex flex-wrap gap-2">
                  {categories.map((c) => (
                    <Button
                      key={c.value}
                      type="button"
                      variant={form.category === c.value ? "default" : "outline"}
                      size="sm"
                      onClick={() => setForm({ ...form, category: c.value })}
                      className={form.category === c.value ? "bg-primary text-primary-foreground" : "border-border"}
                    >
                      {c.label}
                    </Button>
                  ))}
                </div>
              </div>
              <Button type="submit" className="w-full bg-primary text-primary-foreground">Add Action</Button>
            </form>
          </DialogContent>
        </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="glass-card border-border/50">
            <CardContent className="pt-3 pb-3 px-4">
              <div className="flex items-center gap-1.5 mb-1">
                <CheckSquare className="w-3 h-3 text-primary" />
                <span className="text-[11px] text-muted-foreground">Progress</span>
              </div>
              <div className="text-2xl font-bold font-mono tabular-nums">
                {completedCount}/{totalCount}
              </div>
              <div className="text-[11px] text-muted-foreground mt-0.5">{completionRate.toFixed(0)}% done</div>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <Card className="glass-card border-border/50">
            <CardContent className="pt-3 pb-3 px-4">
              <div className="flex items-center gap-1.5 mb-1">
                <Flame className="w-3 h-3 text-gold" />
                <span className="text-[11px] text-muted-foreground">Completed</span>
              </div>
              <div className="text-2xl font-bold text-primary font-mono tabular-nums">{completedCount}</div>
              <div className="text-[11px] text-muted-foreground mt-0.5">actions done</div>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="glass-card border-border/50">
            <CardContent className="pt-3 pb-3 px-4">
              <div className="flex items-center gap-1.5 mb-1">
                <Clock className="w-3 h-3 text-muted-foreground" />
                <span className="text-[11px] text-muted-foreground">Remaining</span>
              </div>
              <div className="text-2xl font-bold text-muted-foreground font-mono tabular-nums">{totalCount - completedCount}</div>
              <div className="text-[11px] text-muted-foreground mt-0.5">actions left</div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <Card className="glass-card border-border/50">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Today&apos;s Actions</CardTitle>
        </CardHeader>
        <CardContent>
          {todayActions.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mb-3">
                <Inbox className="w-6 h-6 text-muted-foreground" />
              </div>
              <p className="text-sm font-medium mb-1">No actions for today</p>
              <p className="text-xs text-muted-foreground">Add actions to start your daily money routine</p>
            </div>
          ) : (
            <div className="space-y-1.5">
              {todayActions.map((action) => {
                const cat = categories.find((c) => c.value === action.category);
                return (
                  <motion.div
                    key={action.id}
                    layout
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-200 group ${
                      action.completed ? "bg-primary/5" : "hover:bg-secondary/50"
                    }`}
                  >
                    <Checkbox
                      checked={action.completed}
                      onCheckedChange={() => toggleDailyAction(action.id)}
                      className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                    />
                    <div className="flex-1 min-w-0">
                      <span
                        className={`text-sm font-medium transition-all duration-200 ${
                          action.completed ? "line-through text-muted-foreground" : ""
                        }`}
                      >
                        {action.title}
                      </span>
                    </div>
                    {cat && (
                      <span
                        className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                        style={{ backgroundColor: `${cat.color}12`, color: cat.color }}
                      >
                        {cat.label}
                      </span>
                    )}
                    <Button variant="ghost" size="icon" className="w-7 h-7 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => setDeleteId(action.id)}>
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </motion.div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={() => setDeleteId(null)}
        title="Delete action?"
        description="This action cannot be undone."
        onConfirm={() => {
          if (deleteId) removeDailyAction(deleteId);
          setDeleteId(null);
        }}
      />
    </div>
  );
}
