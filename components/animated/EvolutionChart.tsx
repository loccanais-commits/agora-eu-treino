'use client';

import { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

type Period = '1m' | '3m' | '6m' | '1y' | 'all';

interface DataPoint {
  date: string;
  value: number;
}

interface EvolutionChartProps {
  data: DataPoint[];
  title: string;
  unit: string;
  color?: string;
  showTrend?: boolean;
}

export function EvolutionChart({
  data,
  title,
  unit,
  color = '#FF6B35',
  showTrend = true,
}: EvolutionChartProps) {
  const [period, setPeriod] = useState<Period>('3m');

  // Filtra dados por período
  const filterDataByPeriod = (data: DataPoint[], period: Period) => {
    if (period === 'all') return data;
    
    const now = new Date();
    const periodDays = {
      '1m': 30,
      '3m': 90,
      '6m': 180,
      '1y': 365,
    };
    
    const cutoff = new Date(now.getTime() - periodDays[period] * 24 * 60 * 60 * 1000);
    return data.filter(d => new Date(d.date) >= cutoff);
  };

  const filteredData = filterDataByPeriod(data, period);

  // Calcula tendência
  const calculateTrend = () => {
    if (filteredData.length < 2) return { direction: 'neutral', change: 0 };
    
    const first = filteredData[0].value;
    const last = filteredData[filteredData.length - 1].value;
    const change = last - first;
    const percentChange = ((change / first) * 100).toFixed(1);
    
    return {
      direction: change > 0 ? 'up' : change < 0 ? 'down' : 'neutral',
      change: Math.abs(change).toFixed(1),
      percentChange,
    };
  };

  const trend = calculateTrend();

  // Formata dados para o gráfico
  const chartData = filteredData.map(d => ({
    ...d,
    formattedDate: format(new Date(d.date), 'dd/MM', { locale: ptBR }),
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-lg font-bold text-foreground">
            {payload[0].value} {unit}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-bold text-foreground">{title}</h3>
          {showTrend && filteredData.length >= 2 && (
            <div className="flex items-center gap-2 mt-1">
              {trend.direction === 'up' && (
                <TrendingUp className="w-4 h-4 text-green-500" />
              )}
              {trend.direction === 'down' && (
                <TrendingDown className="w-4 h-4 text-red-500" />
              )}
              {trend.direction === 'neutral' && (
                <Minus className="w-4 h-4 text-muted-foreground" />
              )}
              <span className={`text-sm font-medium ${
                trend.direction === 'up' 
                  ? 'text-green-500' 
                  : trend.direction === 'down'
                    ? 'text-red-500'
                    : 'text-muted-foreground'
              }`}>
                {trend.direction === 'neutral' ? 'Sem alteração' : `${trend.change} ${unit} (${trend.percentChange}%)`}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Period selector */}
      <div className="flex gap-1 mb-4 overflow-x-auto pb-2">
        {(['1m', '3m', '6m', '1y', 'all'] as Period[]).map((p) => (
          <Button
            key={p}
            size="sm"
            variant={period === p ? 'default' : 'outline'}
            onClick={() => setPeriod(p)}
            className="text-xs px-3"
          >
            {p === '1m' ? '1 mês' : 
             p === '3m' ? '3 meses' : 
             p === '6m' ? '6 meses' : 
             p === '1y' ? '1 ano' : 'Tudo'}
          </Button>
        ))}
      </div>

      {/* Chart */}
      {chartData.length > 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="h-[200px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id={`gradient-${title}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis 
                dataKey="formattedDate" 
                stroke="var(--muted-foreground)"
                fontSize={12}
                tickLine={false}
              />
              <YAxis 
                stroke="var(--muted-foreground)"
                fontSize={12}
                tickLine={false}
                domain={['dataMin - 5', 'dataMax + 5']}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="value"
                stroke={color}
                strokeWidth={2}
                fill={`url(#gradient-${title})`}
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      ) : (
        <div className="h-[200px] flex items-center justify-center bg-muted/30 rounded-lg">
          <p className="text-muted-foreground text-sm">
            Nenhum dado disponível
          </p>
        </div>
      )}
    </Card>
  );
}

// Componente compacto para stats card
interface MiniChartProps {
  data: number[];
  color?: string;
  height?: number;
}

export function MiniChart({ data, color = '#FF6B35', height = 40 }: MiniChartProps) {
  const chartData = data.map((value, index) => ({ value, index }));

  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
