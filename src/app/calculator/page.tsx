"use client";

import { useState } from "react";
import { calculateCompoundInterest, formatCurrency } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calculator as CalcIcon, TrendingUp, DollarSign } from "lucide-react";
import { motion } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function CalculatorPage() {
  const [principal, setPrincipal] = useState(1000);
  const [monthly, setMonthly] = useState(500);
  const [rate, setRate] = useState(8);
  const [years, setYears] = useState(10);

  const result = calculateCompoundInterest(principal, monthly, rate, years);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Compound Interest Calculator</h1>
        <p className="text-muted-foreground text-sm mt-1">Visualize your wealth growth over time</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="glass-card border-border/50">
          <CardHeader>
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <CalcIcon className="w-4 h-4 text-gold" /> Parameters
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Start Capital (€)</Label>
              <Input
                type="number"
                value={principal}
                onChange={(e) => setPrincipal(Number(e.target.value))}
                className="bg-secondary border-border text-lg font-semibold"
              />
            </div>
            <div className="space-y-2">
              <Label>Monthly Contribution (€)</Label>
              <Input
                type="number"
                value={monthly}
                onChange={(e) => setMonthly(Number(e.target.value))}
                className="bg-secondary border-border text-lg font-semibold"
              />
            </div>
            <div className="space-y-2">
              <Label>Annual Rate (%)</Label>
              <Input
                type="number"
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="bg-secondary border-border text-lg font-semibold"
              />
            </div>
            <div className="space-y-2">
              <Label>Years</Label>
              <Input
                type="number"
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="bg-secondary border-border text-lg font-semibold"
              />
            </div>
          </CardContent>
        </Card>

        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}>
              <Card className="glass-card border-border/50">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-1">
                    <DollarSign className="w-4 h-4 text-primary" />
                    <span className="text-xs text-muted-foreground">Total Amount</span>
                  </div>
                  <div className="text-3xl font-bold text-gradient-green">{formatCurrency(result.total)}</div>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
              <Card className="glass-card border-border/50">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingUp className="w-4 h-4 text-gold" />
                    <span className="text-xs text-muted-foreground">Interest Profit</span>
                  </div>
                  <div className="text-3xl font-bold text-gradient-gold">{formatCurrency(result.profit)}</div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <Card className="glass-card border-border/50">
            <CardHeader>
              <CardTitle className="text-sm font-medium">Growth Projection</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[320px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={result.data}>
                    <defs>
                      <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#22C55E" stopOpacity={0.4} />
                        <stop offset="100%" stopColor="#22C55E" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="year"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#A1A1A1", fontSize: 12 }}
                      tickFormatter={(v) => `Y${v}`}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#A1A1A1", fontSize: 12 }}
                      tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#111111",
                        border: "1px solid rgba(255,255,255,0.08)",
                        borderRadius: "8px",
                        color: "#F5F5F5",
                      }}
                      formatter={(value) => [formatCurrency(Number(value)), "Amount"]}
                    />
                    <Area
                      type="monotone"
                      dataKey="amount"
                      stroke="#22C55E"
                      fill="url(#chartGrad)"
                      strokeWidth={2.5}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-border/50">
            <CardHeader><CardTitle className="text-sm font-medium">Year by Year</CardTitle></CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {result.data.map((d) => (
                  <div key={d.year} className="text-center p-3 rounded-lg bg-secondary/50">
                    <div className="text-xs text-muted-foreground mb-1">Year {d.year}</div>
                    <div className="text-sm font-semibold">{formatCurrency(d.amount)}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
