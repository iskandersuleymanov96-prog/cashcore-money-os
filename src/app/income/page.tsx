"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";
import { INCOME_CATEGORIES, INCOME_STATUSES, type IncomeCategory, type IncomeStatus } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Trash2, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export default function IncomePage() {
  const { incomes, addIncome, removeIncome } = useStore();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "clients" as IncomeCategory,
    status: "expected" as IncomeStatus,
    date: new Date().toISOString().slice(0, 10),
    description: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.amount) return;
    addIncome({
      title: form.title,
      amount: Number(form.amount),
      currency: "€",
      category: form.category,
      status: form.status,
      date: form.date,
      description: form.description || undefined,
    });
    setForm({ title: "", amount: "", category: "clients", status: "expected", date: new Date().toISOString().slice(0, 10), description: "" });
    setOpen(false);
  };

  const totalReceived = incomes.filter((i) => i.status === "received").reduce((s, i) => s + i.amount, 0);
  const totalExpected = incomes.filter((i) => i.status === "expected").reduce((s, i) => s + i.amount, 0);
  const totalOverdue = incomes.filter((i) => i.status === "overdue").reduce((s, i) => s + i.amount, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Income Tracker</h1>
          <p className="text-muted-foreground text-sm mt-1">Track and manage all income sources</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger render={<Button className="bg-primary text-primary-foreground hover:bg-primary/90" />}>
              <Plus className="w-4 h-4 mr-2" /> Add Income
          </DialogTrigger>
          <DialogContent className="bg-card border-border">
            <DialogHeader>
              <DialogTitle>Add Income</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>Title</Label>
                <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Client project" className="bg-secondary border-border" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Amount (€)</Label>
                  <Input type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} placeholder="0" className="bg-secondary border-border" />
                </div>
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="bg-secondary border-border" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v as IncomeCategory })}>
                    <SelectTrigger className="bg-secondary border-border"><SelectValue /></SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      {INCOME_CATEGORIES.map((c) => (
                        <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Status</Label>
                  <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v as IncomeStatus })}>
                    <SelectTrigger className="bg-secondary border-border"><SelectValue /></SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      {INCOME_STATUSES.map((s) => (
                        <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Description (optional)</Label>
                <Input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Details..." className="bg-secondary border-border" />
              </div>
              <Button type="submit" className="w-full bg-primary text-primary-foreground">Add Income</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="glass-card border-border/50">
            <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Received</CardTitle></CardHeader>
            <CardContent><div className="text-2xl font-bold text-primary">{formatCurrency(totalReceived)}</div></CardContent>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="glass-card border-border/50">
            <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Expected</CardTitle></CardHeader>
            <CardContent><div className="text-2xl font-bold text-chart-3">{formatCurrency(totalExpected)}</div></CardContent>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="glass-card border-border/50">
            <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Overdue</CardTitle></CardHeader>
            <CardContent><div className="text-2xl font-bold text-destructive">{formatCurrency(totalOverdue)}</div></CardContent>
          </Card>
        </motion.div>
      </div>

      <Card className="glass-card border-border/50">
        <CardHeader><CardTitle className="text-sm font-medium flex items-center gap-2"><TrendingUp className="w-4 h-4 text-primary" /> All Income</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-3">
            {incomes.length === 0 && <p className="text-muted-foreground text-sm">No income records yet.</p>}
            {incomes.map((income) => {
              const statusColor = income.status === "received" ? "text-primary" : income.status === "expected" ? "text-chart-3" : "text-destructive";
              return (
                <div key={income.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm truncate">{income.title}</span>
                      <Badge variant="outline" className={`text-xs ${statusColor} border-current`}>{income.status}</Badge>
                    </div>
                    <span className="text-xs text-muted-foreground">{INCOME_CATEGORIES.find((c) => c.value === income.category)?.label} · {income.date}</span>
                  </div>
                  <div className="flex items-center gap-3 ml-4">
                    <span className="font-semibold">{formatCurrency(income.amount)}</span>
                    <Button variant="ghost" size="icon" className="w-8 h-8 text-muted-foreground hover:text-destructive" onClick={() => removeIncome(income.id)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
