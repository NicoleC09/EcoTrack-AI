/**
 * EcoTrack AI — Calculadora de Emisiones de CO₂
 *
 * Factores de emisión basados en:
 * - IPCC AR6 (2021)
 * - GHG Protocol Corporate Standard
 * - SEMARNAT / Factor de emisión eléctrico México 2023
 */

// ─── Factores de emisión (kg CO₂e por unidad) ────────────────────────────────

export const EMISSION_FACTORS = {
  /** kWh → kg CO₂e (factor de red eléctrica México, CENACE 2023) */
  electricity: 0.454,

  /** 1 camión de reparto × 100 km → kg CO₂e (diésel, promedio EURO IV) */
  truckPer100km: 26.0,

  /** 1 auto × 100 km → kg CO₂e (gasolina, promedio flotilla mixta) */
  carPer100km: 21.0,

  /** km recorrido (vehículo genérico) → kg CO₂e */
  kmGeneric: 0.21,

  /** m³ gas natural → kg CO₂e (IPCC 2006: 2.02 kg CO₂/m³) */
  naturalGasM3: 2.02,

  /** litro gas LP → kg CO₂e */
  lpGasLiter: 1.63,

  /** 1 vuelo doméstico promedio (1,200 km r/t) → kg CO₂e por pasajero */
  flightDomestic: 255,

  /** resma de papel (500 hojas, 80g/m²) → kg CO₂e */
  paperReem: 2.5,

  /** kg residuos sólidos a relleno sanitario → kg CO₂e */
  wasteKg: 0.58,

  /** m³ agua potable (bombeo + tratamiento) → kg CO₂e */
  waterM3: 0.376,
};

// ─── Etiquetas y unidades de visualización ───────────────────────────────────

export const CATEGORY_META = {
  electricity: {
    label: 'Electricidad',
    unit: 'kWh',
    icon: '⚡',
    color: '#f59e0b',
    tip: 'Considera migrar a tarifas de energía renovable o instalar paneles solares.',
  },
  trucks: {
    label: 'Vehículos de carga',
    unit: 'unidades',
    icon: '🚛',
    color: '#ef4444',
    tip: 'Optimiza rutas de reparto y evalúa vehículos eléctricos o híbridos.',
  },
  cars: {
    label: 'Vehículos ligeros',
    unit: 'unidades',
    icon: '🚗',
    color: '#f97316',
    tip: 'Implementa un programa de carpooling o cambia a vehículos eléctricos.',
  },
  km: {
    label: 'Desplazamientos',
    unit: 'km',
    icon: '🛣️',
    color: '#8b5cf6',
    tip: 'Agrupa entregas y usa software de optimización de rutas.',
  },
  naturalGas: {
    label: 'Gas Natural',
    unit: 'm³',
    icon: '🔥',
    color: '#6366f1',
    tip: 'Mejora el aislamiento térmico y moderniza los equipos de calefacción.',
  },
  lpGas: {
    label: 'Gas LP',
    unit: 'litros',
    icon: '🛢️',
    color: '#06b6d4',
    tip: 'Evalúa sustituir gas LP por sistemas eléctricos de inducción.',
  },
  flights: {
    label: 'Vuelos',
    unit: 'vuelos',
    icon: '✈️',
    color: '#3b82f6',
    tip: 'Prioriza videollamadas sobre viajes y elige asientos en clase económica.',
  },
  paper: {
    label: 'Papel',
    unit: 'resmas',
    icon: '📄',
    color: '#10b981',
    tip: 'Digitaliza procesos y usa papel reciclado certificado FSC.',
  },
  waste: {
    label: 'Residuos',
    unit: 'kg',
    icon: '♻️',
    color: '#84cc16',
    tip: 'Implementa separación en la fuente y programa de compostaje.',
  },
  water: {
    label: 'Agua',
    unit: 'm³',
    icon: '💧',
    color: '#0ea5e9',
    tip: 'Instala sistemas de captación pluvial y equipos de bajo consumo.',
  },
};

// ─── Motor de cálculo ─────────────────────────────────────────────────────────

/**
 * Calcula las emisiones en kg CO₂e a partir de los consumos extraídos.
 * @param {Object} consumed — Resultado de parseConsumption().
 * @returns {Object} — { emissions, total, breakdown }
 */
export function calculateEmissions(consumed) {
  const emissions = {};

  if (consumed.electricity) {
    emissions.electricity = consumed.electricity * EMISSION_FACTORS.electricity;
  }

  if (consumed.trucks) {
    // Asumimos 100 km promedio por camión si no hay km explícito
    const kmTruck = consumed.km ? consumed.km / (consumed.trucks + (consumed.cars || 0)) : 100;
    emissions.trucks = consumed.trucks * (kmTruck / 100) * EMISSION_FACTORS.truckPer100km;
  }

  if (consumed.cars) {
    const kmCar = consumed.km ? consumed.km / ((consumed.cars || 0) + (consumed.trucks || 0)) : 50;
    emissions.cars = consumed.cars * (kmCar / 100) * EMISSION_FACTORS.carPer100km;
  }

  // Si hay km pero no vehículos específicos
  if (consumed.km && !consumed.trucks && !consumed.cars) {
    emissions.km = consumed.km * EMISSION_FACTORS.kmGeneric;
  }

  if (consumed.naturalGas) {
    emissions.naturalGas = consumed.naturalGas * EMISSION_FACTORS.naturalGasM3;
  }

  if (consumed.lpGas) {
    emissions.lpGas = consumed.lpGas * EMISSION_FACTORS.lpGasLiter;
  }

  if (consumed.flights) {
    emissions.flights = consumed.flights * EMISSION_FACTORS.flightDomestic;
  }

  if (consumed.paper) {
    emissions.paper = consumed.paper * EMISSION_FACTORS.paperReem;
  }

  if (consumed.waste) {
    emissions.waste = consumed.waste * EMISSION_FACTORS.wasteKg;
  }

  if (consumed.water) {
    emissions.water = consumed.water * EMISSION_FACTORS.waterM3;
  }

  const total = Object.values(emissions).reduce((a, b) => a + b, 0);

  const breakdown = Object.entries(emissions)
    .filter(([, v]) => v > 0)
    .map(([cat, kg]) => ({
      category: cat,
      kg: parseFloat(kg.toFixed(2)),
      percentage: total > 0 ? parseFloat(((kg / total) * 100).toFixed(1)) : 0,
      meta: CATEGORY_META[cat],
      consumed: consumed[cat],
    }))
    .sort((a, b) => b.kg - a.kg);

  return { emissions, total: parseFloat(total.toFixed(2)), breakdown };
}

// ─── Clasificador de impacto ──────────────────────────────────────────────────

export function classifyImpact(totalKg) {
  if (totalKg < 50)   return { level: 'Bajo',   color: 'text-eco-600',   bg: 'bg-eco-100',  bar: 'bg-eco-500', pct: 20 };
  if (totalKg < 200)  return { level: 'Moderado', color: 'text-yellow-600', bg: 'bg-yellow-50', bar: 'bg-yellow-400', pct: 45 };
  if (totalKg < 500)  return { level: 'Alto',   color: 'text-orange-600', bg: 'bg-orange-50', bar: 'bg-orange-400', pct: 70 };
  return                     { level: 'Crítico', color: 'text-red-600',   bg: 'bg-red-50',   bar: 'bg-red-500',  pct: 95 };
}

export function getTips(breakdown) {
  return breakdown.slice(0, 3).map(item => item.meta?.tip).filter(Boolean);
}
