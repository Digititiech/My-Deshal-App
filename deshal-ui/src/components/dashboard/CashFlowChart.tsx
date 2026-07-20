'use client';

import React, { useState } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import { TrendingUp, Calendar, Filter, Download } from 'lucide-react';

interface MonthlyData {
  month: string;
  revenue: number;
  expenses: number;
  netMargin: number;
  movingAverage: number;
}

const mockCashFlowData: MonthlyData[] = [
  { month: 'يناير', revenue: 142000, expenses: 108000, netMargin: 23.9, movingAverage: 140000 },
  { month: 'فبراير', revenue: 155000, expenses: 115000, netMargin: 25.8, movingAverage: 148000 },
  { month: 'مارس', revenue: 148000, expenses: 112000, netMargin: 24.3, movingAverage: 148333 },
  { month: 'أبريل', revenue: 162000, expenses: 120000, netMargin: 25.9, movingAverage: 151666 },
  { month: 'مايو', revenue: 170000, expenses: 125000, netMargin: 26.4, movingAverage: 156000 },
  { month: 'يونيو', revenue: 165000, expenses: 122000, netMargin: 26.0, movingAverage: 157000 },
  { month: 'يوليو', revenue: 178000, expenses: 130000, netMargin: 26.9, movingAverage: 160000 },
  { month: 'أغسطس', revenue: 182000, expenses: 134000, netMargin: 26.3, movingAverage: 163666 },
  { month: 'سبتمبر', revenue: 175000, expenses: 129000, netMargin: 26.2, movingAverage: 166666 },
  { month: 'أكتوبر', revenue: 189000, expenses: 138000, netMargin: 26.9, movingAverage: 171333 },
  { month: 'نوفمبر', revenue: 195000, expenses: 142000, netMargin: 27.1, movingAverage: 176333 },
  { month: 'ديسمبر', revenue: 210000, expenses: 150000, netMargin: 28.5, movingAverage: 184000 },
];

export function CashFlowChart() {
  const [timeframe, setTimeframe] = useState<'12m' | '6m' | '3m'>('12m');

  const filteredData =
    timeframe === '3m'
      ? mockCashFlowData.slice(-3)
      : timeframe === '6m'
      ? mockCashFlowData.slice(-6)
      : mockCashFlowData;

  return (
    <div className="glass-panel rounded-2xl p-6 space-y-6">
      {/* Chart Header Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center space-s-2">
            <div className="h-8 w-8 rounded-lg bg-deshal-primary-50 dark:bg-deshal-primary-950 border border-deshal-primary-200 dark:border-deshal-primary-800 flex items-center justify-center text-deshal-primary-600 dark:text-deshal-primary-400">
              <TrendingUp className="h-4 w-4" />
            </div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">
              تحليل اتجاهات التدفق النقدي وصافي الهامش
            </h3>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            مقارنة الإيرادات بالمصروفات مع التغطية المتحركة لنسبة الربحية (Technical Trend Overlay).
          </p>
        </div>

        {/* Timeframe Filter Buttons */}
        <div className="flex items-center space-s-2 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
          {(['3m', '6m', '12m'] as const).map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                timeframe === tf
                  ? 'bg-white dark:bg-deshal-primary-600 text-deshal-primary-600 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tf === '3m' ? '3 أشهر' : tf === '6m' ? '6 أشهر' : '12 شهراً'}
            </button>
          ))}
        </div>
      </div>

      {/* Chart Container */}
      <div className="w-full h-80 pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={filteredData}
            margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
          >
            <defs>
              <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0284c7" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#0284c7" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 12, fill: '#94a3b8' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              yAxisId="left"
              orientation="right"
              tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
              tick={{ fontSize: 12, fill: '#94a3b8' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              yAxisId="right"
              orientation="left"
              unit="%"
              domain={[15, 35]}
              tick={{ fontSize: 12, fill: '#f59e0b' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="glass-panel p-3.5 rounded-xl text-xs space-y-1.5 shadow-xl border border-slate-200 dark:border-slate-800 dir-rtl text-right">
                      <div className="font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-1">
                        شهر {label}
                      </div>
                      <div className="flex items-center justify-between gap-4 text-emerald-600 dark:text-emerald-400 font-semibold">
                        <span>الإيرادات:</span>
                        <span>{Number(payload[0]?.value).toLocaleString()} ر.ع.</span>
                      </div>
                      <div className="flex items-center justify-between gap-4 text-sky-600 dark:text-sky-400 font-semibold">
                        <span>المصروفات:</span>
                        <span>{Number(payload[1]?.value).toLocaleString()} ر.ع.</span>
                      </div>
                      <div className="flex items-center justify-between gap-4 text-amber-500 font-bold border-t border-slate-200 dark:border-slate-800 pt-1">
                        <span>هامش الربح:</span>
                        <span>{payload[2]?.value}%</span>
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Legend
              verticalAlign="top"
              align="left"
              wrapperStyle={{ paddingBottom: '12px', fontSize: '12px' }}
              formatter={(value) => (
                <span className="text-slate-600 dark:text-slate-300 font-semibold mx-2">
                  {value === 'revenue'
                    ? 'الإيرادات (ر.ع.)'
                    : value === 'expenses'
                    ? 'المصروفات (ر.ع.)'
                    : 'اتجاه صافي الهامش (%)'}
                </span>
              )}
            />
            <Area
              yAxisId="left"
              type="monotone"
              dataKey="revenue"
              fill="url(#revenueGrad)"
              stroke="#10b981"
              strokeWidth={2.5}
            />
            <Area
              yAxisId="left"
              type="monotone"
              dataKey="expenses"
              fill="url(#expenseGrad)"
              stroke="#0284c7"
              strokeWidth={2}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="netMargin"
              stroke="#f59e0b"
              strokeWidth={3}
              dot={{ r: 4, fill: '#f59e0b' }}
              activeDot={{ r: 6 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
