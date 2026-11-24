
import { motion } from 'framer-motion';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { TrendingUp } from 'lucide-react';
import type { PointsDay } from '../../types/progress';

interface Props {
  history: PointsDay[];
}

export default function PointsChart({ history }: Props) {
  const totalWeek = history.reduce((sum, d) => sum + d.points, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="bg-slate-900/60 backdrop-blur border border-slate-800 rounded-2xl p-5"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
          <TrendingUp size={18} className="text-cyan-400" />
          Points gagnés (7 derniers jours)
        </h2>

        <p className="text-xs text-cyan-400 font-bold">
          +{totalWeek} pts
        </p>
      </div>

      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={history}
            margin={{ top: 15, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="pointsGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#6366f1" stopOpacity={0.02} />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke="#334155"
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="dayLabel"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#94a3b8', fontSize: 10 }}
              dy={10}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 10 }}
              allowDecimals={false}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                border: '1px solid #334155',
                borderRadius: '12px',
                color: '#fff',
                fontSize: '12px',
              }}
              formatter={(value) => [`${value} pts`, 'Points gagnés']}
              labelStyle={{ color: '#22d3ee', marginBottom: 4 }}
            />

            <Area
              type="monotone"
              dataKey="points"
              stroke="#22d3ee"
              strokeWidth={3}
              fill="url(#pointsGradient)"
              dot={{ r: 4, fill: '#22d3ee', stroke: '#0f172a', strokeWidth: 2 }}
              activeDot={{ r: 7, fill: '#818cf8', stroke: '#fff', strokeWidth: 2 }}
              animationDuration={1200}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
