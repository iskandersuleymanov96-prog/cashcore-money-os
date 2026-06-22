"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import { formatCurrency, exportToCSV } from "@/lib/utils";
import { INCOME_CATEGORIES, INCOME_STATUSES, type IncomeCategory, type IncomeStatus } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { Plus, Trash2, TrendingUp, Inbox, Download } from "lucide-react";
import { motion } from "framer-motion";

export default function IncomePage() {
  const { incomes, addIncome, removeIncome } = useStore();
  const [open, setOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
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

  const statusStyles: Record<string, string> = {
    received: "bg-primary/10 text-primary border-primary/20",
    expected: "bg-chart-3/10 text-chart-3 border-chart-3/20",
    overdue: "bg-destructive/10 text-destructive border-destructive/20",
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Доходы</h1>
          <p className="text-muted-foreground text-sm mt-0.5">Управляйте всеми источниками дохода</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="border-border" onClick={() => exportToCSV(incomes.map(({ id, ...rest }) => rest), "income.csv")}>
            <Download className="w-4 h-4 mr-1.5" /> Export
          </Button>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger render={<Button className="bg-primary text-primary-foreground hover:bg-primary/90" />}>
            <Plus className="w-4 h-4 mr-1.5" /> Добавить доход
          </DialogTrigger>
          <DialogContent className="bg-card border-border sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Добавить доход</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>Название</Label>
                <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Client project" className="bg-secondary border-border" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Сумма (€)</Label>
                  <Input type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} placeholder="0" className="bg-secondary border-border font-mono" />
                </div>
                <div className="space-y-2">
                  <Label>Дата</Label>
                  <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="bg-secondary border-border" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Категория</Label>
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
                  <Label>Статус</Label>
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
                <Label>Описание (опционально)</Label>
                <Input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Details..." className="bg-secondary border-border" />
              </div>
              <Button type="submit" className="w-full bg-primary text-primary-foreground">Добавить доход</Button>
            </form>
          </DialogContent>
        </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="glass-card border-border/50">
            <CardContent className="pt-3 pb-3 px-4">
              <div className="text-[11px] text-muted-foreground mb-1">Получено</div>
              <div className="text-xl font-bold text-primary font-mono tabular-nums">{formatCurrency(totalReceived)}</div>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <Card className="glass-card border-border/50">
            <CardContent className="pt-3 pb-3 px-4">
              <div className="text-[11px] text-muted-foreground mb-1">Ожидается</div>
              <div className="text-xl font-bold text-chart-3 font-mono tabular-nums">{formatCurrency(totalExpected)}</div>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="glass-card border-border/50">
            <CardContent className="pt-3 pb-3 px-4">
              <div className="text-[11px] text-muted-foreground mb-1">Просрочено</div>
              <div className="text-xl font-bold text-destructive font-mono tabular-nums">{formatCurrency(totalOverdue)}</div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <Card className="glass-card border-border/50">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-primary" /> Все доходы
          </CardTitle>
        </CardHeader>
        <CardContent>
          {incomes.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mb-3">
                <Inbox className="w-6 h-6 text-muted-foreground" />
              </div>
              <p className="text-sm font-medium mb-1">Нет записей о доходах</p>
              <p className="text-xs text-muted-foreground">Добавьте первый доход для начала</p>
            </div>
          ) : (
            <div className="space-y-1.5">
              {incomes.map((income) => (
                <div key={income.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-secondary/50 transition-colors group">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm truncate">{income.title}</span>
                      <Badge variant="outline" className={`text-[10px] px-1.5 py-0 h-4 border ${statusStyles[income.status]}`}>
                        {income.status}
                      </Badge>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {INCOME_CATEGORIES.find((c) => c.value === income.category)?.label} · {income.date}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 ml-4">
                    <span className="font-semibold font-mono tabular-nums">{formatCurrency(income.amount)}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="w-7 h-7 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => setDeleteId(income.id)}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={() => setDeleteId(null)}
        title="Удалить доход?"
        description="Это действие необратимо."
        onConfirm={() => {
          if (deleteId) removeIncome(deleteId);
          setDeleteId(null);
        }}
      />
    </div>
  );
}
