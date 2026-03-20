# 🌿 EcoTrack AI

**Calculadora de Huella de Carbono con Interfaz Conversacional**

MVP desarrollado como proyecto Capstone del curso de Vibe Coding. Permite a pequeños negocios calcular su huella de carbono describiendo sus actividades en lenguaje natural.

![Tech Stack](https://img.shields.io/badge/React-19-61dafb?logo=react)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite)
![Tailwind](https://img.shields.io/badge/Tailwind-3-06b6d4?logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Características

- 💬 **Interfaz conversacional** — Describe actividades en español natural
- 🤖 **Motor NLP** — Extrae automáticamente electricidad, vehículos, gas, vuelos, residuos y más
- 📊 **Visualización en tiempo real** — Gráfica donut + desglose por categoría
- 🌍 **Factores IPCC reales** — Basados en IPCC AR6 y SEMARNAT 2023
- 💡 **Recomendaciones contextuales** — Tips específicos por fuente de emisión
- 📱 **Responsive** — Optimizado para desktop y móvil

## 🚀 Inicio rápido

```bash
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

## 💡 Ejemplos de uso

```
"Hoy usamos 5 camionetas de reparto y gastamos 200 kWh de electricidad"
"Recorrimos 450 km en autos y consumimos 30 m³ de gas natural"  
"3 vuelos de negocios, 80 kg de residuos y 10 resmas de papel"
```

## 📋 Documentación

Ver [`BITACORA.md`](./BITACORA.md) para el proceso completo de desarrollo, prompts utilizados y reflexión sobre Vibe Coding.

## 📁 Estructura del proyecto

```
src/
├── components/
│   ├── Header.jsx          # Barra de navegación
│   ├── ChatPanel.jsx       # Interfaz de chat con state management
│   ├── ChatMessage.jsx     # Componentes de burbujas de mensaje
│   └── ResultsPanel.jsx    # Panel de resultados con gráfica Recharts
├── utils/
│   ├── textParser.js       # Motor NLP (extracción + generación de respuesta)
│   └── carbonCalculator.js # Cálculo de emisiones con factores IPCC
├── App.jsx                 # Layout principal
└── main.jsx                # Entry point
```

## 🛠 Stack

- **React 19** + **Vite 8**
- **Tailwind CSS 3** para estilos
- **Recharts** para visualizaciones
- **Lucide React** para iconografía
- **react-markdown** para renderizado de respuestas

---

*Desarrollado con Vibe Coding usando Cursor AI*
