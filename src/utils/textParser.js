/**
 * EcoTrack AI — Motor de Análisis de Lenguaje Natural
 *
 * Simula el comportamiento de un modelo de IA para extraer
 * datos de consumo de texto libre en español e inglés.
 * En producción, este módulo se conecta a la API de OpenAI.
 */

// ─── Patrones de extracción ───────────────────────────────────────────────────

const PATTERNS = {
  // Electricidad / kWh
  electricity: [
    /(\d+(?:[.,]\d+)?)\s*k?wh/gi,
    /(\d+(?:[.,]\d+)?)\s*kilowatts?\s*hora/gi,
    /(\d+(?:[.,]\d+)?)\s*kw\s*(?:de\s*)?(?:luz|electricidad|energ[ií]a|corriente)/gi,
    /(?:consumimos?|gastamos?|usamos?)\s+(\d+(?:[.,]\d+)?)\s*(?:de\s*)?(?:luz|electricidad|energ[ií]a)/gi,
  ],

  // Vehículos de carga / camiones
  trucks: [
    /(\d+)\s*camion(?:es|eta[s]?|cito[s]?)?(?:\s+de\s+reparto)?/gi,
    /(\d+)\s*veh[ií]culos?\s*(?:de\s*)?(?:carga|reparto|entrega)/gi,
    /(\d+)\s*furgon(?:es|eta[s]?)?/gi,
    /(\d+)\s*trailer[s]?/gi,
    /(\d+)\s*cami[oó]n/gi,
  ],

  // Autos / vehículos ligeros
  cars: [
    /(\d+)\s*(?:autos?|carros?|coches?|sedanes?|automóviles?)/gi,
    /(\d+)\s*veh[ií]culos?\s*(?:ligeros?|peque[nñ]os?|compactos?)?(?!\s*de\s*carga)/gi,
    /(\d+)\s*motos?(?:cicletas?)?/gi,
  ],

  // Kilómetros recorridos
  km: [
    /(\d+(?:[.,]\d+)?)\s*kil[oó]metros?/gi,
    /(\d+(?:[.,]\d+)?)\s*km/gi,
    /recorr(?:emos?|imos?|ieron)\s+(\d+(?:[.,]\d+)?)/gi,
  ],

  // Gas natural (m³)
  naturalGas: [
    /(\d+(?:[.,]\d+)?)\s*m[³3]\s*(?:de\s*)?gas/gi,
    /(\d+(?:[.,]\d+)?)\s*metros?\s*c[uú]bicos?\s*(?:de\s*)?gas/gi,
    /gas\s+natural[:\s]+(\d+(?:[.,]\d+)?)/gi,
    /(\d+(?:[.,]\d+)?)\s*(?:de\s*)?gas\s+natural/gi,
  ],

  // Gas LP (litros o kg)
  lpGas: [
    /(\d+(?:[.,]\d+)?)\s*(?:litros?|lts?|kg|kilos?)\s*(?:de\s*)?(?:gas\s*lp|gas\s*propano|lp)/gi,
    /gas\s*lp[:\s]+(\d+(?:[.,]\d+)?)/gi,
  ],

  // Vuelos (personas × horas o km)
  flights: [
    /(\d+)\s*vuelos?/gi,
    /(\d+)\s*personas?\s*(?:en\s*)?(?:avi[oó]n|vuelo|aer[eo])/gi,
    /viaj(?:amos?|aron)\s+(\d+)\s*(?:personas?)?(?:\s*en\s*avi[oó]n)?/gi,
  ],

  // Papel (resmas o kg)
  paper: [
    /(\d+(?:[.,]\d+)?)\s*resmas?\s*(?:de\s*)?papel/gi,
    /(\d+(?:[.,]\d+)?)\s*hojas?\s*(?:de\s*)?papel/gi,
    /(\d+(?:[.,]\d+)?)\s*kg\s*(?:de\s*)?papel/gi,
  ],

  // Residuos / basura (kg)
  waste: [
    /(\d+(?:[.,]\d+)?)\s*kg\s*(?:de\s*)?(?:basura|residuos?|desechos?)/gi,
    /(\d+(?:[.,]\d+)?)\s*kg\s*(?:de\s*)?desperdicios?/gi,
    /generamos?\s+(\d+(?:[.,]\d+)?)\s*kg/gi,
  ],

  // Agua (m³ o litros)
  water: [
    /(\d+(?:[.,]\d+)?)\s*m[³3]\s*(?:de\s*)?agua/gi,
    /(\d+(?:[.,]\d+)?)\s*litros?\s*(?:de\s*)?agua/gi,
    /(\d+(?:[.,]\d+)?)\s*(?:de\s*)?agua\s*potable/gi,
  ],
};

// ─── Extractor principal ──────────────────────────────────────────────────────

/**
 * Analiza texto libre y extrae cantidades de consumo.
 * @param {string} text — Descripción en lenguaje natural del usuario.
 * @returns {Object} — Mapa de categorías con sus cantidades.
 */
export function parseConsumption(text) {
  const result = {};

  for (const [category, patterns] of Object.entries(PATTERNS)) {
    for (const regex of patterns) {
      regex.lastIndex = 0;
      const match = regex.exec(text);
      if (match) {
        const value = parseFloat(match[1].replace(',', '.'));
        if (!isNaN(value) && value > 0) {
          result[category] = (result[category] || 0) + value;
        }
      }
    }
  }

  return result;
}

// ─── Generador de respuesta conversacional ────────────────────────────────────

/**
 * Genera una respuesta en lenguaje natural basada en los datos extraídos.
 * @param {string} userText — Texto original del usuario.
 * @param {Object} consumed — Datos extraídos.
 * @param {Object} emissions — Emisiones calculadas por categoría (kg CO₂e).
 * @returns {string} — Respuesta del asistente.
 */
export function generateResponse(userText, consumed, emissions) {
  const total = Object.values(emissions).reduce((a, b) => a + b, 0);

  if (total === 0) {
    return (
      'No pude detectar actividades con huella de carbono en tu mensaje. ' +
      'Intenta incluir datos como: **kWh de electricidad**, número de **vehículos**, ' +
      '**kilómetros recorridos**, **m³ de gas**, etc.\n\n' +
      '**Ejemplos:**\n' +
      '- *"Usamos 300 kWh de luz y 3 camionetas recorrieron 120 km"*\n' +
      '- *"Gastamos 50 m³ de gas natural y generamos 80 kg de residuos"*\n' +
      '- *"2 vuelos de negocios y 10 resmas de papel"*'
    );
  }

  const topCategory = Object.entries(emissions).sort((a, b) => b[1] - a[1])[0];
  const categoryNames = {
    electricity: 'electricidad',
    trucks: 'vehículos de carga',
    cars: 'vehículos ligeros',
    km: 'kilómetros recorridos',
    naturalGas: 'gas natural',
    lpGas: 'gas LP',
    flights: 'vuelos',
    paper: 'papel',
    waste: 'residuos',
    water: 'agua',
  };

  const lines = [`Analicé tu reporte. Aquí está el resultado:`];

  for (const [cat, kg] of Object.entries(emissions)) {
    if (kg > 0) {
      lines.push(`- **${categoryNames[cat] || cat}**: ${kg.toFixed(2)} kg CO₂e`);
    }
  }

  lines.push(`\n**Total: ${total.toFixed(2)} kg CO₂e** para este período.`);

  if (topCategory[1] > total * 0.5) {
    lines.push(
      `\n⚠️ La mayor fuente de emisiones es **${categoryNames[topCategory[0]] || topCategory[0]}** ` +
      `(${((topCategory[1] / total) * 100).toFixed(0)}% del total). ` +
      `Te recomiendo enfocarte ahí para reducir tu huella.`
    );
  }

  const treesNeeded = Math.ceil(total / 21);
  lines.push(`\n🌳 Para compensar estas emisiones necesitarías plantar aproximadamente **${treesNeeded} árbol${treesNeeded !== 1 ? 'es'  : ''}**.`);

  return lines.join('\n');
}
