'use client';

import React from 'react';
import {
  TrendingUp,
  Percent,
  Wallet,
  Scale,
  ArrowUpLeft,
  ArrowDownLeft,
  Activity
} from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string;
  unit?: string;
  change: string;
  isPositive: boolean;
  subtitle: string;
  icon: React.ElementType;
  sparkline?: number[];
  colorTheme: 'primary' | 'secondary' | 'emerald' | 'amber';
}

function MiniSparkline({ data, isPositive }: { data: number[]; isPositive: boolean }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const points = data
    .map((val, i) => {
      const x = (i / (data.length - 1)) * 100;
      const y = 30 - ((val - min) / range) * 25;
      return `${x},${y}`;
    })
    .join(' ');

  const strokeColor = isPositive ? '#10b981' : '#f43f5e';

  return (
    <svg className="w-20 h-8 overflow-visible" viewBox="0 0 100 30">
      <polyline
        fill="none"
        stroke={strokeColor}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

export function FinancialKPIs() {
  const kpis: KPICardProps[] = [
    {
      title: 'إجمالي الإيرادات (Total Revenue)',
      value: '184,250',
      unit: 'ر.ع.',
      change: '+16.4%',
      isPositive: true,
      subtitle: 'نمو مقارنة بالربع الماضي',
      icon: TrendingUp,
      sparkline: [120, 135, 128, 145, 160, 172, 184],
      colorTheme: 'primary',
    },
    {
      title: 'هامش الربح الصافي (Net Profit Margin)',
      value: '24.8',
      unit: '%',
      change: '+3.2%',
      isPositive: true,
      subtitle: 'أعلى من المتوسط القطاعي (18%)',
      icon: Percent,
      sparkline: [21, 20.5, 22, 23.1, 23.8, 24.2, 24.8],
      colorTheme: 'secondary',
    },
    {
      title: 'التدفق النقدي التشغيلي (Cash Flow)',
      value: '96,400',
      unit: 'ر.ع.',
      change: '+11.8%',
      isPositive: true,
      subtitle: 'صافي النقد المولد من النشاط',
      icon: Wallet,
      sparkline: [75, 80, 78, 86, 90, 92, 96.4],
      colorTheme: 'emerald',
    },
    {
      title: 'نسبة السيولة السريعة (Current Ratio)',
      value: '2.15',
      unit: 'x',
      change: '-0.4%',
      isPositive: true,
      subtitle: 'مستوى الأمان المالي ممتاز (تغطية 2.1x)',
      icon: Scale,
      sparkline: [2.3, 2.25, 2.2, 2.18, 2.17, 2.16, 2.15],
      colorTheme: 'amber',
    },
  ];

  const themeClasses = {
    primary: {
      bg: 'bg-deshal-primary-50 dark:bg-deshal-primary-950/60',
      border: 'border-deshal-primary-200 dark:border-deshal-primary-800/60',
      icon: 'text-deshal-primary-600 dark:text-deshal-primary-400',
    },
    secondary: {
      bg: 'bg-deshal-secondary-50 dark:bg-deshal-secondary-950/60',
      border: 'border-deshal-secondary-200 dark:border-deshal-secondary-800/60',
      icon: 'text-deshal-secondary-600 dark:text-deshal-secondary-400',
    },
    emerald: {
      bg: 'bg-emerald-50 dark:bg-emerald-950/60',
      border: 'border-emerald-200 dark:border-emerald-800/60',
      icon: 'text-emerald-600 dark:text-emerald-400',
    },
    amber: {
      bg: 'bg-amber-50 dark:bg-amber-950/60',
      border: 'border-amber-200 dark:border-amber-800/60',
      icon: 'text-amber-600 dark:text-amber-400',
    },
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {kpis.map((kpi, idx) => {
        const Icon = kpi.icon;
        const theme = themeClasses[kpi.colorTheme];
        return (
          <div
            key={idx}
            className="glass-panel rounded-2xl p-5 relative overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/10"
          >
            {/* Header: Title & Icon */}
            <div className="flex items-start justify-between">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 leading-snug max-w-[170px]">
                {kpi.title}
              </span>
              <div className={`h-10 w-10 rounded-xl ${theme.bg} border ${theme.border} flex items-center justify-center ${theme.icon}`}>
                <Icon className="h-5 w-5" />
              </div>
            </div>

            {/* Metric Value & Micro Sparkline */}
            <div className="mt-4 flex items-end justify-between">
              <div className="flex items-baseline space-s-1.5">
                <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {kpi.value}
                </span>
                {kpi.unit && (
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    {kpi.unit}
                  </span>
                )}
              </div>
              {kpi.sparkline && (
                <div className="ps-2">
                  <MiniSparkline data={kpi.sparkline} isPositive={kpi.isPositive} />
                </div>
              )}
            </div>

            {/* Subtitle & Trend Percentage Badge */}
            <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between text-xs">
              <div className="flex items-center space-s-1 font-semibold text-emerald-600 dark:text-emerald-400">
                {kpi.isPositive ? (
                  <ArrowUpLeft className="h-3.5 w-3.5" />
                ) : (
                  <ArrowDownLeft className="h-3.5 w-3.5 text-rose-500" />
                )}
                <span>{kpi.change}</span>
              </div>
              <span className="text-[11px] text-slate-400 dark:text-slate-500 truncate max-w-[130px]">
                {kpi.subtitle}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
