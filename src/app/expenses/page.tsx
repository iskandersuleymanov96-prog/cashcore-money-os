"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import { formatCurrency, exportToCSV } from "@/lib/utils";
import { EXPENSE_CATEGORIES, EXPENSE_TYPES, type ExpenseCategory, type ExpenseType } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { Plus, Trash2, TrendingDown, BarChart3, Inbox, Download } from "lucide-react";
import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = ["#22C55E", "#D4AF37", "#3B82F6", "#A855F7", "#EC4899", "#EF4444", "#F59E0B", "#06B6D4", "#8B5CF6", "#64748B"];

export default function ExpensesPage() {
  const { expenses, addExpense, removeExpense } = useStore();
  const [open, setOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "food" as ExpenseCategory,
    expense_type: "neutral" as ExpenseType,
    date: new Date().toISOString().slice(0, 10),
    description: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.amount) return;
    addExpense({
      title: form.title,
      amount: Number(form.amount),
      currency: "€",
      category: form.category,
      expense_type: form.expense_type,
      date: form.date,
      description: form.description || undefined,
    });
    setForm({ title: "", amount: "", category: "food", expense_type: "neutral", date: new Date().toISOString().slice(0, 10), description: "" });
    setOpen(false);
  };

  const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);
  const totalAssets = expenses.filter((e) => e.expense_type === "asset").reduce((s, e) => s + e.amount, 0);
  const totalLiabilities = expenses.filter((e) => e.expense_type === "liability").reduce((s, e) => s + e.amount, 0);
  const totalNeutral = expenses.filter((e) => e.expense_type === "neutral").reduce((s, e) => s + e.amount, 0);

  const pieData = Object.entries(
    expenses.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.amount;
      return acc;
    }, {} as Record<string, number>)
  ).map(([name, value]) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    value,
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Expenses</h1>
          <p className="text-muted-foreground text-sm mt-0.5">Track spending and classify by type</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="border-border" onClick={() => exportToCSV(expenses.map(({ id, ...rest }) => rest), "expenses.csv")}>
            <Download className="w-4 h-4 mr-1.5" /> Export
          </Button>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger render={<Button className="bg-primary text-primary-foreground hover:bg-primary/90" />}>
            <Plus className="w-4 h-4 mr-1.5" /> Add Expense
          </DialogTrigger>
          <DialogContent className="bg-card border-border sm:max-w-md">
            <DialogHeader><DialogTitle>Add Expense</DialogTitle></DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>Title</Label>
                <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Groceries" className="bg-secondary border-border" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Amount (€)</Label>
                  <Input type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} placeholder="0" className="bg-secondary border-border font-mono" />
                </div>
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="bg-secondary border-border" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v as ExpenseCategory })}>
                    <SelectTrigger className="bg-secondary border-border"><SelectValue /></SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      {EXPENSE_CATEGORIES.map((c) => <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Type</Label>
                  <Select value={form.expense_type} onValueChange={(v) => setForm({ ...form, expense_type: v as ExpenseType })}>
                    <SelectTrigger className="bg-secondary border-border"><SelectValue /></SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      {EXPENSE_TYPES.map((t) => <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button type="submit" className="w-full bg-primary text-primary-foreground">Add Expense</Button>
            </form>
          </DialogContent>
        </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Total", value: totalExpenses, color: "text-destructive" },
          { label: "Assets", value: totalAssets, color: "text-primary" },
          { label: "Liabilities", value: totalLiabilities, color: "text-destructive" },
          { label: "Neutral", value: totalNeutral, color: "text-muted-foreground" },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card className="glass-card border-border/50">
              <CardContent className="pt-3 pb-3 px-4">
                <div className="text-[11px] text-muted-foreground mb-1">{stat.label}</div>
                <div className={`text-xl font-bold font-mono tabular-nums ${stat.color}`}>{formatCurrency(stat.value)}</div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="glass-card border-border/50">
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium flex items-center gap-2"><BarChart3 className="w-4 h-4 text-gold" /> Breakdown</CardTitle></CardHeader>
          <CardContent>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                    {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: "#18181b", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "10px", color: "#F5F5F5", fontSize: "12px", boxShadow: "0 8px 32px rgba(0,0,0,0.4)" }}
                    formatter={(value) => formatCurrency(Number(value))}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2">
              {pieData.map((d, i) => (
                <div key={d.name} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                  {d.name}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-border/50 lg:col-span-2">
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium flex items-center gap-2"><TrendingDown className="w-4 h-4 text-destructive" /> All Expenses</CardTitle></CardHeader>
          <CardContent>
            {expenses.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mb-3">
                  <Inbox className="w-6 h-6 text-muted-foreground" />
                </div>
                <p className="text-sm font-medium mb-1">No expenses yet</p>
                <p className="text-xs text-muted-foreground">Add your first expense to start tracking</p>
              </div>
            ) : (
              <div className="space-y-1.5">
                {expenses.map((expense) => {
                  const typeInfo = EXPENSE_TYPES.find((t) => t.value === expense.expense_type);
                  return (
                    <div key={expense.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-secondary/50 transition-colors group">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm truncate">{expense.title}</span>
                          <Badge variant="outline" className="text-[10px] px-1.5 py-0 h-4 border" style={{ color: typeInfo?.color, borderColor: `${typeInfo?.color}30` }}>
                            {typeInfo?.label}
                          </Badge>
                        </div>
                        <span className="text-xs text-muted-foreground">{EXPENSE_CATEGORIES.find((c) => c.value === expense.category)?.label} · {expense.date}</span>
                      </div>
                      <div className="flex items-center gap-3 ml-4">
                        <span className="font-semibold text-destructive font-mono tabular-nums">-{formatCurrency(expense.amount)}</span>
                        <Button variant="ghost" size="icon" className="w-7 h-7 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => setDeleteId(expense.id)}>
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={() => setDeleteId(null)}
        title="Delete expense?"
        description="This action cannot be undone."
        onConfirm={() => {
          if (deleteId) removeExpense(deleteId);
          setDeleteId(null);
        }}
      />
    </div>
  );
}
