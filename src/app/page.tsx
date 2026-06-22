"use client";

import { useStore } from "@/lib/store";
import { formatCurrency, calculateMoneyStatus, MONEY_STATUS_CONFIG } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  CheckCircle2,
  Circle,
  Sparkles,
  AlertTriangle,
  Shield,
  Rocket,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const fadeIn = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as const },
};

const STATUS_ICONS = {
  growth: Rocket,
  normal: Shield,
  risk: AlertTriangle,
  chaos: AlertTriangle,
};

const RUSSIAN_MONTHS = ["Янв", "Фев", "Мар", "Апр", "Май", "Июн", "Июл", "Авг", "Сен", "Окт", "Ноя", "Дек"];

export default function DashboardPage() {
  const { incomes, expenses, goals, dailyActions, toggleDailyAction } = useStore();

  const totalIncome = incomes
    .filter((i) => i.status === "received")
    .reduce((s, i) => s + i.amount, 0);
  const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);
  const netResult = totalIncome - totalExpenses;
  const totalCapital = goals.reduce((s, g) => s + g.current_amount, 0) + netResult;
  const savingsRate = totalIncome > 0 ? (netResult / totalIncome) * 100 : 0;

  const moneyStatus = calculateMoneyStatus(totalIncome, totalExpenses, savingsRate);
  const statusConfig = MONEY_STATUS_CONFIG[moneyStatus];
  const StatusIcon = STATUS_ICONS[moneyStatus];

  const todayActions = dailyActions.filter((a) => {
    const today = new Date().toISOString().slice(0, 10);
    return a.date === today;
  });
  const incompleteActions = todayActions.filter((a) => !a.completed);
  const allCompleted = todayActions.length > 0 && incompleteActions.length === 0;

  const expenseByCategory = expenses.reduce(
    (acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.amount;
      return acc;
    },
    {} as Record<string, number>
  );

  const expenseChartData = Object.entries(expenseByCategory)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, value]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      value,
    }));

  const monthlyData = [
    { month: "Янв", income: 5200, expenses: 2600 },
    { month: "Фев", income: 6100, expenses: 2800 },
    { month: "Мар", income: 4800, expenses: 2400 },
    { month: "Апр", income: 7200, expenses: 3100 },
    { month: "Май", income: 6800, expenses: 2700 },
    { month: "Июн", income: totalIncome, expenses: totalExpenses },
  ];

  const CATEGORY_LABELS: Record<string, string> = {
    housing: "Жильё",
    food: "Еда",
    transport: "Транспорт",
    subscriptions: "Подписки",
    education: "Образование",
    marketing: "Маркетинг",
    equipment: "Оборудование",
    entertainment: "Развлечения",
    travel: "Путешествия",
    other: "Другое",
  };

  return (
    <div className="space-y-6">
      {/* Money Status Banner */}
      <motion.div {...fadeIn}>
        <div
          className="relative overflow-hidden rounded-2xl border p-4 md:p-5"
          style={{ backgroundColor: `${statusConfig.color}08`, borderColor: `${statusConfig.color}20` }}
        >
          <div className="absolute top-0 right-0 w-40 h-40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" style={{ backgroundColor: `${statusConfig.color}10` }} />
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${statusConfig.color}15` }}>
                <StatusIcon className="w-5 h-5" style={{ color: statusConfig.color }} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold" style={{ color: statusConfig.color }}>{statusConfig.label}</span>
                  <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-4" style={{ backgroundColor: `${statusConfig.color}15`, color: statusConfig.color, borderColor: `${statusConfig.color}25` }}>
                    {statusConfig.description}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Денежный статус на {new Date().toLocaleDateString("ru-RU", { day: "numeric", month: "long" })}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Норма накоплений</p>
              <p className="text-lg font-bold font-mono tabular-nums" style={{ color: statusConfig.color }}>
                {savingsRate.toFixed(1)}%
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Hero Balance */}
      <motion.div {...fadeIn} transition={{ ...fadeIn.transition, delay: 0.05 }}>
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#111111] via-[#0d1a12] to-[#111111] border border-border/50 p-6 md:p-8">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
          <div className="relative">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Общий капитал</span>
              <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-4">
                {new Date().toLocaleDateString("ru-RU", { month: "short", year: "numeric" })}
              </Badge>
            </div>
            <div className="text-4xl md:text-5xl font-bold tracking-tight mb-3 font-mono tabular-nums">
              {formatCurrency(totalCapital)}
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 text-sm">
                <ArrowUpRight className="w-3.5 h-3.5 text-primary" />
                <span className="text-primary font-medium font-mono tabular-nums">+{formatCurrency(totalIncome)}</span>
                <span className="text-muted-foreground">доходы</span>
              </div>
              <div className="w-px h-4 bg-border" />
              <div className="flex items-center gap-1.5 text-sm">
                <ArrowDownRight className="w-3.5 h-3.5 text-destructive" />
                <span className="text-destructive font-medium font-mono tabular-nums">-{formatCurrency(totalExpenses)}</span>
                <span className="text-muted-foreground">расходы</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <motion.div {...fadeIn} transition={{ ...fadeIn.transition, delay: 0.1 }}>
          <Card className="glass-card border-border/50">
            <CardContent className="pt-4 pb-3 px-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-muted-foreground font-medium">Чистый результат</span>
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${netResult >= 0 ? "bg-primary/10" : "bg-destructive/10"}`}>
                  {netResult >= 0 ? <ArrowUpRight className="w-3.5 h-3.5 text-primary" /> : <ArrowDownRight className="w-3.5 h-3.5 text-destructive" />}
                </div>
              </div>
              <div className={`text-2xl font-bold tracking-tight font-mono tabular-nums ${netResult >= 0 ? "text-primary" : "text-destructive"}`}>
                {netResult >= 0 ? "+" : ""}{formatCurrency(netResult)}
              </div>
              <p className="text-[11px] text-muted-foreground mt-1">
                норма накоплений {savingsRate.toFixed(0)}%
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div {...fadeIn} transition={{ ...fadeIn.transition, delay: 0.15 }}>
          <Card className="glass-card border-border/50">
            <CardContent className="pt-4 pb-3 px-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-muted-foreground font-medium">Доходы</span>
                <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="w-3.5 h-3.5 text-primary" />
                </div>
              </div>
              <div className="text-2xl font-bold tracking-tight text-primary font-mono tabular-nums">
                {formatCurrency(totalIncome)}
              </div>
              <p className="text-[11px] text-muted-foreground mt-1">
                {incomes.filter((i) => i.status === "received").length} получено
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div {...fadeIn} transition={{ ...fadeIn.transition, delay: 0.2 }}>
          <Card className="glass-card border-border/50">
            <CardContent className="pt-4 pb-3 px-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-muted-foreground font-medium">Расходы</span>
                <div className="w-7 h-7 rounded-lg bg-destructive/10 flex items-center justify-center">
                  <TrendingDown className="w-3.5 h-3.5 text-destructive" />
                </div>
              </div>
              <div className="text-2xl font-bold tracking-tight text-destructive font-mono tabular-nums">
                {formatCurrency(totalExpenses)}
              </div>
              <p className="text-[11px] text-muted-foreground mt-1">
                {expenses.length} транзакций
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div {...fadeIn} transition={{ ...fadeIn.transition, delay: 0.25 }}>
          <Card className="glass-card border-border/50">
            <CardContent className="pt-4 pb-3 px-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-muted-foreground font-medium">Накопления</span>
                <div className="w-7 h-7 rounded-lg bg-gold/10 flex items-center justify-center">
                  <DollarSign className="w-3.5 h-3.5 text-gold" />
                </div>
              </div>
              <div className="text-2xl font-bold tracking-tight text-gold font-mono tabular-nums">
                {formatCurrency(Math.max(netResult, 0))}
              </div>
              <p className="text-[11px] text-muted-foreground mt-1">
                сохранено за месяц
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Today Money Focus */}
      <motion.div {...fadeIn} transition={{ ...fadeIn.transition, delay: 0.3 }}>
        <Card className="glass-card border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-gold" />
              Сегодняшний денежный фокус
            </CardTitle>
          </CardHeader>
          <CardContent>
            {allCompleted ? (
              <div className="flex flex-col items-center py-6 gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                </div>
                <p className="text-sm font-medium text-primary">Все действия выполнены!</p>
                <p className="text-xs text-muted-foreground">Отличная работа! Продолжай в том же духе.</p>
              </div>
            ) : (
              <div className="space-y-2">
                {incompleteActions.map((action) => (
                  <div key={action.id} className="flex items-center justify-between py-2 px-3 rounded-lg bg-background/50 hover:bg-background/80 transition-colors">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => toggleDailyAction(action.id)}
                        className="shrink-0"
                      >
                        <Circle className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
                      </button>
                      <div>
                        <p className="text-sm font-medium">{action.title}</p>
                        <p className="text-[11px] text-muted-foreground">{action.category}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => toggleDailyAction(action.id)}
                      className="text-xs text-muted-foreground hover:text-primary transition-colors px-2 py-1 rounded hover:bg-primary/10"
                    >
                      Отметить
                    </button>
                  </div>
                ))}
                {incompleteActions.length === 0 && todayActions.length > 0 && (
                  <div className="flex flex-col items-center py-6 gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6 text-primary" />
                    </div>
                    <p className="text-sm font-medium text-primary">Все действия выполнены!</p>
                    <p className="text-xs text-muted-foreground">Отличная работа! Продолжай в том же духе.</p>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <motion.div {...fadeIn} transition={{ ...fadeIn.transition, delay: 0.35 }} className="lg:col-span-2">
          <Card className="glass-card border-border/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Денежный поток</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyData}>
                    <defs>
                      <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#22C55E" stopOpacity={0.25} />
                        <stop offset="100%" stopColor="#22C55E" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#EF4444" stopOpacity={0.2} />
                        <stop offset="100%" stopColor="#EF4444" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="month"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#71717a", fontSize: 11 }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#71717a", fontSize: 11 }}
                      tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
                      width={35}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#18181b",
                        border: "1px solid rgba(255,255,255,0.06)",
                        borderRadius: "10px",
                        color: "#F5F5F5",
                        fontSize: "12px",
                        boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
                      }}
                      formatter={(value, name) => [formatCurrency(Number(value)), name === "income" ? "Доходы" : "Расходы"]}
                    />
                    <Area
                      type="monotone"
                      dataKey="income"
                      stroke="#22C55E"
                      fill="url(#incomeGrad)"
                      strokeWidth={2}
                    />
                    <Area
                      type="monotone"
                      dataKey="expenses"
                      stroke="#EF4444"
                      fill="url(#expenseGrad)"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div {...fadeIn} transition={{ ...fadeIn.transition, delay: 0.4 }}>
          <Card className="glass-card border-border/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Основные расходы</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={expenseChartData} layout="vertical">
                    <XAxis
                      type="number"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#71717a", fontSize: 10 }}
                      tickFormatter={(v) => `${v}`}
                    />
                    <YAxis
                      type="category"
                      dataKey="name"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#a1a1aa", fontSize: 11 }}
                      width={85}
                      tickFormatter={(v) => CATEGORY_LABELS[v.toLowerCase()] || v}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#18181b",
                        border: "1px solid rgba(255,255,255,0.06)",
                        borderRadius: "10px",
                        color: "#F5F5F5",
                        fontSize: "12px",
                        boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
                      }}
                      formatter={(value) => [formatCurrency(Number(value)), "Сумма"]}
                    />
                    <Bar dataKey="value" fill="#D4AF37" radius={[0, 4, 4, 0]} barSize={16} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Goals */}
      <motion.div {...fadeIn} transition={{ ...fadeIn.transition, delay: 0.45 }}>
        <Card className="glass-card border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Target className="w-4 h-4 text-gold" />
              Цели
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {goals.map((goal) => {
                const progress = Math.min((goal.current_amount / goal.target_amount) * 100, 100);
                return (
                  <div key={goal.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{goal.title}</span>
                      <span className="text-xs text-muted-foreground font-mono tabular-nums">
                        {formatCurrency(goal.current_amount)} / {formatCurrency(goal.target_amount)}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Progress value={progress} className="h-1.5 flex-1" />
                      <span className="text-[11px] text-muted-foreground w-9 text-right font-mono tabular-nums">
                        {progress.toFixed(0)}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
