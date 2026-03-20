import { useEffect, useRef } from 'react';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { classifyImpact, getTips } from '../utils/carbonCalculator';

// ─── Tooltip personalizado del gráfico ───────────────────────────────────────

function CustomTooltip({ active, payload }) {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div className="bg-white border border-eco-200 rounded-xl px-3 py-2 shadow-lg text-xs">
        <p className="font-semibold text-gray-700">{d.meta?.icon} {d.meta?.label}</p>
        <p className="text-eco-600 font-bold">{d.kg.toFixed(2)} kg CO₂e</p>
        <p className="text-gray-400">{d.percentage}% del total</p>
      </div>
    );
  }
  return null;
}

// ─── Barra de progreso animada ────────────────────────────────────────────────

function ProgressBar({ percentage, color }) {
  return (
    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-1000 ease-out"
        style={{ width: `${percentage}%`, backgroundColor: color }}
      />
    </div>
  );
}

// ─── Tarjeta de una categoría ─────────────────────────────────────────────────

function BreakdownItem({ item }) {
  const { meta, kg, percentage, consumed, category } = item;
  const unitLabels = {
    electricity: 'kWh',
    trucks: 'unidades',
    cars: 'unidades',
    km: 'km',
    naturalGas: 'm³',
    lpGas: 'L',
    flights: 'vuelos',
    paper: 'resmas',
    waste: 'kg',
    water: 'm³',
  };

  return (
    <div className="flex items-start gap-3 p-3 rounded-xl hover:bg-eco-50 transition-colors">
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center text-base flex-shrink-0"
        style={{ backgroundColor: `${meta?.color}20` }}
      >
        {meta?.icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <p className="text-xs font-semibold text-gray-700 truncate">{meta?.label}</p>
          <p className="text-xs font-bold text-gray-800 ml-2 flex-shrink-0">{kg.toFixed(2)} kg</p>
        </div>
        <ProgressBar percentage={percentage} color={meta?.color} />
        <p className="text-xs text-gray-400 mt-1">
          {consumed} {unitLabels[category]} · {percentage}%
        </p>
      </div>
    </div>
  );
}

// ─── Panel principal ──────────────────────────────────────────────────────────

export default function ResultsPanel({ result }) {
  if (!result) {
    return (
      <div className="bg-white rounded-2xl border border-dashed border-eco-200 p-8 text-center h-full flex flex-col items-center justify-center">
        <div className="w-16 h-16 bg-eco-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl">
          🌱
        </div>
        <p className="text-sm font-semibold text-gray-600">Sin análisis todavía</p>
        <p className="text-xs text-gray-400 mt-2 max-w-[200px] leading-relaxed">
          Describe las actividades de tu negocio en el chat para ver tu huella de carbono aquí.
        </p>
      </div>
    );
  }

  const { total, breakdown } = result;
  const impact = classifyImpact(total);
  const tips = getTips(breakdown);
  const chartData = breakdown.map(item => ({
    name: item.meta?.label,
    kg: item.kg,
    percentage: item.percentage,
    meta: item.meta,
  }));

  return (
    <div className="space-y-4 animate-fade-in">

      {/* ── Tarjeta total ── */}
      <div className={`result-card rounded-2xl border p-5 ${impact.bg} border-eco-100`}>
        <p className="text-xs font-semibold text-eco-600 uppercase tracking-wider mb-1">
          Huella Total Estimada
        </p>
        <div className="flex items-end gap-2 mb-3">
          <span className={`text-4xl font-bold ${impact.color}`}>
            {total.toFixed(1)}
          </span>
          <span className="text-base text-gray-500 mb-1">kg CO₂e</span>
        </div>
        <div className="h-2 bg-white rounded-full overflow-hidden shadow-inner">
          <div
            className={`h-full rounded-full transition-all duration-1000 ${impact.bar}`}
            style={{ width: `${impact.pct}%` }}
          />
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className={`text-xs font-semibold ${impact.color}`}>
            Impacto {impact.level}
          </span>
          <span className="text-xs text-gray-400">
            ≈ {Math.ceil(total / 21)} árbol{Math.ceil(total / 21) !== 1 ? 'es' : ''} para compensar
          </span>
        </div>
      </div>

      {/* ── Gráfica de pastel ── */}
      {chartData.length > 0 && (
        <div className="result-card bg-white rounded-2xl border border-eco-100 p-5">
          <p className="text-xs font-semibold text-eco-500 uppercase tracking-wider mb-3">
            Desglose por Categoría
          </p>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="kg"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={index} fill={entry.meta?.color || '#22c55e'} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  iconType="circle"
                  iconSize={8}
                  formatter={(value) => (
                    <span className="text-xs text-gray-600">{value}</span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* ── Desglose detallado ── */}
      <div className="result-card bg-white rounded-2xl border border-eco-100 p-5">
        <p className="text-xs font-semibold text-eco-500 uppercase tracking-wider mb-2">
          Detalle de Emisiones
        </p>
        <div className="divide-y divide-eco-50">
          {breakdown.map((item) => (
            <BreakdownItem key={item.category} item={item} />
          ))}
        </div>
      </div>

      {/* ── Recomendaciones ── */}
      {tips.length > 0 && (
        <div className="result-card bg-eco-700 rounded-2xl p-5">
          <p className="text-xs font-semibold text-eco-200 uppercase tracking-wider mb-3">
            💡 Recomendaciones
          </p>
          <ul className="space-y-2">
            {tips.map((tip, i) => (
              <li key={i} className="flex gap-2 text-xs text-eco-100 leading-relaxed">
                <span className="text-eco-400 flex-shrink-0 mt-0.5">→</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
