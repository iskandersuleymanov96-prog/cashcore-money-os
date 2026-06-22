"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { Plus, Trash2, GitBranch, Zap, Inbox } from "lucide-react";
import { motion } from "framer-motion";
import type { ScenarioItem } from "@/lib/types";

export default function ScenariosPage() {
  const { scenarios, addScenario, removeScenario } = useStore();
  const [open, setOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", probability: "70" });
  const [items, setItems] = useState<ScenarioItem[]>([{ label: "", amount: 0, frequency: "monthly" }]);

  const handleAddItem = () => setItems([...items, { label: "", amount: 0, frequency: "monthly" }]);
  const handleRemoveItem = (i: number) => setItems(items.filter((_, idx) => idx !== i));
  const handleUpdateItem = (i: number, field: keyof ScenarioItem, value: string | number) => {
    const newItems = [...items];
    newItems[i] = { ...newItems[i], [field]: value } as ScenarioItem;
    setItems(newItems);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name) return;
    addScenario({
      name: form.name,
      items: items.filter((it) => it.label),
      probability: Number(form.probability),
    });
    setForm({ name: "", probability: "70" });
    setItems([{ label: "", amount: 0, frequency: "monthly" }]);
    setOpen(false);
  };

  const calcMonthly = (s: { items: ScenarioItem[] }) =>
    s.items.reduce((sum, item) => {
      if (item.frequency === "monthly") return sum + item.amount;
      if (item.frequency === "weekly") return sum + item.amount * 4.33;
      if (item.frequency === "yearly") return sum + item.amount / 12;
      return sum + item.amount;
    }, 0);

  const calcYearly = (s: { items: ScenarioItem[] }) => calcMonthly(s) * 12;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Scenarios</h1>
          <p className="text-muted-foreground text-sm mt-0.5">Model different income scenarios</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger render={<Button className="bg-primary text-primary-foreground hover:bg-primary/90" />}>
            <Plus className="w-4 h-4 mr-1.5" /> New Scenario
          </DialogTrigger>
          <DialogContent className="bg-card border-border sm:max-w-md max-h-[85vh] overflow-y-auto">
            <DialogHeader><DialogTitle>Create Scenario</DialogTitle></DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>Scenario Name</Label>
                <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="3 Clients at 2000€" className="bg-secondary border-border" />
              </div>
              <div className="space-y-2">
                <Label>Probability (%)</Label>
                <Input type="number" value={form.probability} onChange={(e) => setForm({ ...form, probability: e.target.value })} className="bg-secondary border-border font-mono" />
              </div>
              <div className="space-y-3">
                <Label>Income Items</Label>
                {items.map((item, i) => (
                  <div key={i} className="flex gap-2 items-end">
                    <div className="flex-1 space-y-1">
                      <Input value={item.label} onChange={(e) => handleUpdateItem(i, "label", e.target.value)} placeholder="Label" className="bg-secondary border-border" />
                    </div>
                    <div className="w-24 space-y-1">
                      <Input type="number" value={item.amount || ""} onChange={(e) => handleUpdateItem(i, "amount", Number(e.target.value))} placeholder="€" className="bg-secondary border-border font-mono" />
                    </div>
                    <select value={item.frequency} onChange={(e) => handleUpdateItem(i, "frequency", e.target.value)} className="bg-secondary border border-border rounded-lg px-2 py-2 text-sm text-foreground h-[36px]">
                      <option value="monthly">Monthly</option>
                      <option value="weekly">Weekly</option>
                      <option value="yearly">Yearly</option>
                    </select>
                    {items.length > 1 && (
                      <Button type="button" variant="ghost" size="icon" className="w-9 h-9 text-muted-foreground hover:text-destructive shrink-0" onClick={() => handleRemoveItem(i)}>
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    )}
                  </div>
                ))}
                <Button type="button" variant="outline" size="sm" onClick={handleAddItem} className="border-border">
                  <Plus className="w-3 h-3 mr-1" /> Add Item
                </Button>
              </div>
              <Button type="submit" className="w-full bg-primary text-primary-foreground">Create Scenario</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {scenarios.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center mb-4">
            <Inbox className="w-7 h-7 text-muted-foreground" />
          </div>
          <p className="text-sm font-medium mb-1">No scenarios yet</p>
          <p className="text-xs text-muted-foreground">Create your first scenario to model income</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {scenarios.map((scenario, i) => {
            const monthly = calcMonthly(scenario);
            const yearly = calcYearly(scenario);
            return (
              <motion.div key={scenario.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                <Card className="glass-card border-border/50 h-full">
                  <CardHeader className="flex flex-row items-start justify-between pb-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                        <GitBranch className="w-4 h-4 text-primary" />
                      </div>
                      <CardTitle className="text-sm font-medium">{scenario.name}</CardTitle>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-4">
                        <Zap className="w-2.5 h-2.5 mr-0.5 text-gold" /> {scenario.probability}%
                      </Badge>
                      <Button variant="ghost" size="icon" className="w-7 h-7 text-muted-foreground hover:text-destructive" onClick={() => setDeleteId(scenario.id)}>
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-1.5">
                      {scenario.items.map((item, j) => (
                        <div key={j} className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">{item.label}</span>
                          <span className="font-medium font-mono tabular-nums text-xs">{formatCurrency(item.amount)}/{item.frequency}</span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-border pt-3">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className="text-[11px] text-muted-foreground mb-0.5">Monthly</div>
                          <div className="text-xl font-bold text-primary font-mono tabular-nums">{formatCurrency(monthly)}</div>
                        </div>
                        <div>
                          <div className="text-[11px] text-muted-foreground mb-0.5">Yearly</div>
                          <div className="text-xl font-bold font-mono tabular-nums">{formatCurrency(yearly)}</div>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px] text-muted-foreground">
                        <span>Efficiency</span>
                        <span className="font-mono tabular-nums">{scenario.probability}%</span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-1.5">
                        <div className="bg-primary h-1.5 rounded-full transition-all duration-500" style={{ width: `${scenario.probability}%` }} />
                      </div>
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
        title="Delete scenario?"
        description="This action cannot be undone."
        onConfirm={() => {
          if (deleteId) removeScenario(deleteId);
          setDeleteId(null);
        }}
      />
    </div>
  );
}
