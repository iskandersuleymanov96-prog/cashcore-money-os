"use client";

import { useState, useMemo } from "react";
import { useStore } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";
import { SCENARIO_TEMPLATE_CONFIGS } from "@/lib/utils";
import type { ScenarioTemplate, ScenarioItem } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { Plus, Trash2, GitBranch, Zap, Inbox, Users, Target, ArrowRight, Calculator } from "lucide-react";
import { motion } from "framer-motion";

const TEMPLATE_ICONS: Record<ScenarioTemplate, string> = {
  quick_money: "⚡",
  medium_income: "📊",
  subscription: "🔄",
  high_ticket: "💎",
  investment: "📈",
  debt_relief: "🛡️",
};

export default function ScenariosPage() {
  const { scenarios, addScenario, removeScenario } = useStore();
  const [open, setOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<ScenarioTemplate | null>(null);
  const [form, setForm] = useState({ name: "", probability: "70" });
  const [items, setItems] = useState<ScenarioItem[]>([{ label: "", amount: 0, frequency: "monthly" }]);

  // Client Math state
  const [mathGoal, setMathGoal] = useState<number>(10000);
  const [mathCheck, setMathCheck] = useState<number>(1000);
  const [mathConversion, setMathConversion] = useState<number>(10);

  const handleTemplateSelect = (template: ScenarioTemplate) => {
    const config = SCENARIO_TEMPLATE_CONFIGS[template];
    setSelectedTemplate(template);
    setForm({ name: config.name, probability: String(config.defaultProbability) });
    setItems(config.defaultItems.map((item) => ({ ...item })));
    setOpen(true);
  };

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
      description: selectedTemplate ? SCENARIO_TEMPLATE_CONFIGS[selectedTemplate].description : undefined,
    });
    setForm({ name: "", probability: "70" });
    setItems([{ label: "", amount: 0, frequency: "monthly" }]);
    setSelectedTemplate(null);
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

  const calcExpectedIncome = (s: { items: ScenarioItem[]; probability: number }) =>
    calcMonthly(s) * (s.probability / 100);

  // Client Math calculations
  const mathClients = useMemo(() => {
    if (mathCheck <= 0) return 0;
    return Math.ceil(mathGoal / mathCheck);
  }, [mathGoal, mathCheck]);

  const mathOffers = useMemo(() => {
    if (mathConversion <= 0) return 0;
    return Math.ceil(mathClients / (mathConversion / 100));
  }, [mathClients, mathConversion]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Сценарии</h1>
          <p className="text-muted-foreground text-sm mt-0.5">Моделируйте разные варианты дохода</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger render={<Button className="bg-primary text-primary-foreground hover:bg-primary/90" />}>
            <Plus className="w-4 h-4 mr-1.5" /> Новый сценарий
          </DialogTrigger>
          <DialogContent className="bg-card border-border sm:max-w-md max-h-[85vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{selectedTemplate ? "Создать из шаблона" : "Новый сценарий"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>Название</Label>
                <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="3 клиента по 2000€" className="bg-secondary border-border" />
              </div>
              <div className="space-y-2">
                <Label>Вероятность (%)</Label>
                <Input type="number" value={form.probability} onChange={(e) => setForm({ ...form, probability: e.target.value })} className="bg-secondary border-border font-mono" />
              </div>
              <div className="space-y-3">
                <Label>Статьи дохода</Label>
                {items.map((item, i) => (
                  <div key={i} className="flex gap-2 items-end">
                    <div className="flex-1 space-y-1">
                      <Input value={item.label} onChange={(e) => handleUpdateItem(i, "label", e.target.value)} placeholder="Название" className="bg-secondary border-border" />
                    </div>
                    <div className="w-24 space-y-1">
                      <Input type="number" value={item.amount || ""} onChange={(e) => handleUpdateItem(i, "amount", Number(e.target.value))} placeholder="€" className="bg-secondary border-border font-mono" />
                    </div>
                    <select value={item.frequency} onChange={(e) => handleUpdateItem(i, "frequency", e.target.value)} className="bg-secondary border border-border rounded-lg px-2 py-2 text-sm text-foreground h-[36px]">
                      <option value="monthly">Месяц</option>
                      <option value="weekly">Неделя</option>
                      <option value="yearly">Год</option>
                    </select>
                    {items.length > 1 && (
                      <Button type="button" variant="ghost" size="icon" className="w-9 h-9 text-muted-foreground hover:text-destructive shrink-0" onClick={() => handleRemoveItem(i)}>
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    )}
                  </div>
                ))}
                <Button type="button" variant="outline" size="sm" onClick={handleAddItem} className="border-border">
                  <Plus className="w-3 h-3 mr-1" /> Добавить статью
                </Button>
              </div>
              <Button type="submit" className="w-full bg-primary text-primary-foreground">
                {selectedTemplate ? "Создать из шаблона" : "Создать сценарий"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Template Picker */}
      <div className="space-y-3">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <Zap className="w-5 h-5 text-gold" />
          Шаблоны сценариев
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {(Object.keys(SCENARIO_TEMPLATE_CONFIGS) as ScenarioTemplate[]).map((template) => {
            const config = SCENARIO_TEMPLATE_CONFIGS[template];
            return (
              <motion.div key={template} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <button
                  onClick={() => handleTemplateSelect(template)}
                  className="w-full text-left p-3 rounded-xl border border-border/50 bg-card hover:bg-accent/50 hover:border-primary/30 transition-all group cursor-pointer"
                >
                  <div className="text-2xl mb-2">{TEMPLATE_ICONS[template]}</div>
                  <div className="text-sm font-medium mb-0.5 group-hover:text-primary transition-colors">{config.name}</div>
                  <div className="text-[11px] text-muted-foreground">{config.description}</div>
                  <div className="mt-2 text-[10px] text-muted-foreground font-mono">
                    {config.defaultItems.length} статей · {config.defaultProbability}%
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Scenario Cards */}
      <div className="space-y-3">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <GitBranch className="w-5 h-5 text-primary" />
          Ваши сценарии
        </h2>
        {scenarios.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center mb-4">
              <Inbox className="w-7 h-7 text-muted-foreground" />
            </div>
            <p className="text-sm font-medium mb-1">Пока нет сценариев</p>
            <p className="text-xs text-muted-foreground">Выберите шаблон или создайте свой сценарий</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {scenarios.map((scenario, i) => {
              const monthly = calcMonthly(scenario);
              const yearly = calcYearly(scenario);
              const expected = calcExpectedIncome(scenario);
              const totalClients = scenario.items.filter((it) => it.label.toLowerCase().includes("клиент")).length || scenario.items.length;
              const avgCheck = scenario.items.length > 0 ? monthly / scenario.items.filter((it) => it.amount > 0).length || 1 : 0;
              const offersNeeded = avgCheck > 0 ? Math.ceil(monthly / (avgCheck * (scenario.probability / 100))) : 0;

              return (
                <motion.div key={scenario.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                  <Card className="glass-card border-border/50 h-full">
                    <CardHeader className="flex flex-row items-start justify-between pb-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                          <GitBranch className="w-4 h-4 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-sm font-medium">{scenario.name}</CardTitle>
                          {scenario.description && (
                            <p className="text-[11px] text-muted-foreground mt-0.5">{scenario.description}</p>
                          )}
                        </div>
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
                      {/* Income items */}
                      <div className="space-y-1.5">
                        {scenario.items.map((item, j) => (
                          <div key={j} className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">{item.label}</span>
                            <span className="font-medium font-mono tabular-nums text-xs">
                              {formatCurrency(item.amount)}/{item.frequency === "monthly" ? "мес" : item.frequency === "weekly" ? "нед" : "год"}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Stats grid */}
                      <div className="border-t border-border pt-3">
                        <div className="grid grid-cols-3 gap-3 mb-3">
                          <div className="text-center">
                            <div className="text-[10px] text-muted-foreground mb-0.5">В месяц</div>
                            <div className="text-lg font-bold text-primary font-mono tabular-nums">{formatCurrency(monthly)}</div>
                          </div>
                          <div className="text-center">
                            <div className="text-[10px] text-muted-foreground mb-0.5">В год</div>
                            <div className="text-lg font-bold font-mono tabular-nums">{formatCurrency(yearly)}</div>
                          </div>
                          <div className="text-center">
                            <div className="text-[10px] text-muted-foreground mb-0.5">Ожидаемый</div>
                            <div className="text-lg font-bold text-emerald-500 font-mono tabular-nums">{formatCurrency(expected)}</div>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-3 text-[11px] text-muted-foreground">
                          <div className="text-center">
                            <Users className="w-3 h-3 mx-auto mb-0.5" />
                            <span className="font-mono">{totalClients}</span> клиентов
                          </div>
                          <div className="text-center">
                            <Target className="w-3 h-3 mx-auto mb-0.5" />
                            <span className="font-mono">{formatCurrency(avgCheck)}</span>/клиент
                          </div>
                          <div className="text-center">
                            <ArrowRight className="w-3 h-3 mx-auto mb-0.5" />
                            <span className="font-mono">{offersNeeded}</span> офферов
                          </div>
                        </div>
                      </div>

                      {/* Conversion info */}
                      <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                        <span>Конверсия: {scenario.probability}%</span>
                      </div>

                      {/* Probability bar */}
                      <div className="space-y-1">
                        <div className="w-full bg-secondary rounded-full h-1.5">
                          <div
                            className="h-1.5 rounded-full transition-all duration-500"
                            style={{
                              width: `${scenario.probability}%`,
                              background: scenario.probability >= 70 ? "#22C55E" : scenario.probability >= 40 ? "#EAB308" : "#EF4444",
                            }}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Client Math Section */}
      <div className="space-y-3">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <Calculator className="w-5 h-5 text-blue-500" />
          Математика клиента
        </h2>
        <Card className="glass-card border-border/50">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Inputs */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-sm">Цель по доходу</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">€</span>
                    <Input
                      type="number"
                      value={mathGoal || ""}
                      onChange={(e) => setMathGoal(Number(e.target.value))}
                      placeholder="10000"
                      className="bg-secondary border-border font-mono pl-7 text-lg"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm">Средний чек</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">€</span>
                    <Input
                      type="number"
                      value={mathCheck || ""}
                      onChange={(e) => setMathCheck(Number(e.target.value))}
                      placeholder="1000"
                      className="bg-secondary border-border font-mono pl-7 text-lg"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm">Конверсия</Label>
                  <div className="relative">
                    <Input
                      type="number"
                      value={mathConversion || ""}
                      onChange={(e) => setMathConversion(Number(e.target.value))}
                      placeholder="10"
                      className="bg-secondary border-border font-mono pr-7 text-lg"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">%</span>
                  </div>
                </div>
              </div>

              {/* Results */}
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-secondary/50 rounded-xl p-4 text-center">
                    <div className="text-[11px] text-muted-foreground mb-1">Клиентов нужно</div>
                    <div className="text-3xl font-bold text-primary font-mono tabular-nums">{mathClients}</div>
                  </div>
                  <div className="bg-secondary/50 rounded-xl p-4 text-center">
                    <div className="text-[11px] text-muted-foreground mb-1">Офферов нужно</div>
                    <div className="text-3xl font-bold text-amber-500 font-mono tabular-nums">{mathOffers}</div>
                  </div>
                  <div className="bg-secondary/50 rounded-xl p-4 text-center">
                    <div className="text-[11px] text-muted-foreground mb-1">При {mathConversion}% конв.</div>
                    <div className="text-3xl font-bold text-emerald-500 font-mono tabular-nums">{mathOffers}</div>
                  </div>
                </div>

                {/* Result text */}
                <div className="bg-primary/5 border border-primary/20 rounded-xl p-4">
                  <p className="text-sm leading-relaxed">
                    Чтобы заработать <span className="font-bold text-primary">{formatCurrency(mathGoal)}</span>, нужно примерно{" "}
                    <span className="font-bold text-primary">{mathClients}</span> клиентов по{" "}
                    <span className="font-bold text-primary">{formatCurrency(mathCheck)}</span> или{" "}
                    <span className="font-bold text-amber-500">{mathOffers}</span> офферов при конверсии{" "}
                    <span className="font-bold text-emerald-500">{mathConversion}%</span>.
                  </p>
                </div>

                {/* Visual breakdown */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span>Клиенты × Средний чек = Доход</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <div className="w-2 h-2 rounded-full bg-amber-500" />
                    <span>Офферы × Конверсия = Клиенты</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>Цель ÷ Средний чек = Нужно клиентов</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={() => setDeleteId(null)}
        title="Удалить сценарий?"
        description="Это действие нельзя отменить."
        onConfirm={() => {
          if (deleteId) removeScenario(deleteId);
          setDeleteId(null);
        }}
      />
    </div>
  );
}
