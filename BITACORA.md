# 📋 Bitácora del Proyecto — EcoTrack AI

> **Proyecto Integrador Capstone: "De la Idea a la Realidad con Vibe Coding"**
> Fecha: Marzo 2026 | Herramienta principal: Cursor (AI-powered IDE)

---

## 1. Definición del "Vibe" y Master Prompt

### Visión del Producto

EcoTrack AI es un MVP de aplicación web que permite a dueños de pequeños negocios calcular su huella de carbono mediante una interfaz conversacional en lenguaje natural. El usuario no necesita conocer factores de emisión ni llenar formularios complejos; simplemente describe sus actividades del día como lo haría con un colega.

### 🎯 Master Prompt Inicial

```
Actúa como un experto en desarrollo fullstack y sostenibilidad ambiental.
Necesito construir un MVP para una startup llamada "EcoTrack AI".

VISIÓN TÉCNICA:
- Framework: React + Vite con Tailwind CSS
- Estilo: Minimalista, moderno, tonos verdes (#16a34a como color primario)
- Fuente: Inter (Google Fonts)
- Librería de gráficas: Recharts
- Sin backend por ahora — todo en el cliente

FUNCIONALIDADES CORE:
1. Interfaz de chat donde el usuario describe actividades en español natural
   Ej: "Hoy usamos 5 camionetas de reparto y gastamos 200 kWh de electricidad"
2. Motor de NLP (regex + heurísticas) que extrae: electricidad (kWh),
   vehículos (camiones/autos), kilómetros, gas natural/LP, vuelos, papel, residuos, agua
3. Calculadora de emisiones CO₂e con factores reales (IPCC AR6 + SEMARNAT)
4. Panel de resultados con: total kg CO₂e, gráfica de pastel por categoría,
   desglose detallado con barras, y recomendaciones de reducción
5. Respuesta conversacional generada dinámicamente

ESTÉTICA:
- Paleta: eco-50 (#f0fdf4) como fondo, eco-600 (#16a34a) como primario
- Layout de dos columnas: chat izquierda, resultados derecha
- Cards con hover effect sutil, bordes redondeados (rounded-2xl)
- Animaciones suaves de entrada (slide-up, fade-in)
- Indicador de escritura con tres puntos pulsantes

ARQUITECTURA DE ARCHIVOS:
src/
  components/
    Header.jsx       → Barra de navegación con logo
    ChatPanel.jsx    → Contenedor del chat con state management
    ChatMessage.jsx  → Componentes de burbuja (User, Assistant, Welcome, Typing)
    ResultsPanel.jsx → Panel de resultados con gráfica Recharts
  utils/
    textParser.js    → Motor NLP: parseConsumption() + generateResponse()
    carbonCalculator.js → calculateEmissions() + factores IPCC + clasificador impacto
  App.jsx → Layout principal (grid 3:2)
  main.jsx → Entry point React
  index.css → Tailwind + animaciones custom

Haz que la experiencia se sienta como hablar con un asistente inteligente que entiende
el contexto de sostenibilidad empresarial.
```

---

## 2. Proceso de Desarrollo Iterativo

### Iteración 1: Scaffolding inicial
**Prompt:** `"Inicializa un proyecto Vite React con Tailwind CSS 3 en el directorio actual. Configura tailwind.config.js para incluir una paleta de colores 'eco' basada en verde (#16a34a) con variantes del 50 al 900."`

**Resultado:** Proyecto base con Vite + React + Tailwind, configuración de colores personalizada y estructura de carpetas definida.

---

### Iteración 2: Motor de NLP
**Prompt:** `"Crea src/utils/textParser.js con una función parseConsumption(text) que use expresiones regulares para extraer del texto libre: electricidad en kWh, camiones, autos, km recorridos, m³ de gas natural, litros de gas LP, número de vuelos, resmas de papel, kg de residuos y m³ de agua. Soporta español e inglés. También crea generateResponse() que genere una respuesta markdown con el resumen de emisiones y equivalencia en árboles."`

**Resultado:** Motor de extracción con 10 categorías, soporte multilingüe, manejo de variantes de escritura (camioneta/camión/furgoneta) y generación de respuesta contextual.

---

### Iteración 3: Calculadora de emisiones
**Prompt:** `"En src/utils/carbonCalculator.js implementa calculateEmissions(consumed) usando factores IPCC AR6 y SEMARNAT 2023. Para electricidad: 0.454 kg CO₂/kWh (red México). Para camiones: 26 kg CO₂/100km. Para autos: 21 kg CO₂/100km. Gas natural: 2.02 kg/m³. Agrega classifyImpact() que clasifique en Bajo/Moderado/Alto/Crítico según el total. Agrega CATEGORY_META con colores, íconos y tips de reducción por categoría."`

**Resultado:** Calculadora con 10 factores de emisión reales, clasificador de impacto en 4 niveles, metadata visual por categoría y tips personalizados de reducción.

---

### Iteración 4: Interfaz de chat
**Prompt:** `"Diseña ChatPanel.jsx con: burbujas de mensaje diferenciadas (usuario: fondo eco-600, asistente: blanco con borde), indicador de 'escritura' con 3 puntos pulsantes, 4 prompts de ejemplo clicables, textarea con Enter para enviar y Shift+Enter para nueva línea, delay simulado de 900-1500ms para sensación de análisis IA, scroll automático al último mensaje y botón de nueva sesión."`

**Resultado:** Chat fluido con UX pulida, prompts de ejemplo, estados de carga y gestión de mensajes con React state.

---

### Iteración 5: Panel de resultados
**Prompt:** `"Crea ResultsPanel.jsx con: tarjeta de total CO₂e con colores según nivel de impacto, gráfica de pastel Recharts (donut chart) con tooltip personalizado, lista de desglose con barras de progreso animadas y porcentaje, tarjeta de recomendaciones con fondo eco-700. Estado vacío con ícono 🌱 cuando no hay datos."`

**Resultado:** Panel completo con visualización dinámica, gráfica interactiva y recomendaciones contextuales basadas en las top 3 fuentes de emisión.

---

### Iteración 6: Refinamiento visual
**Prompt:** `"Ajusta el diseño para ser más minimalista: reduce el padding, usa border-eco-100 en lugar de grises, agrega transiciones hover en las cards (transform translateY -2px con sombra verde sutil), asegura que el layout sea responsive con lg:grid-cols-5 (3 chat + 2 resultados) y que ambas columnas tengan scroll independiente con altura calc(100vh - 112px)."`

**Resultado:** Interfaz refinada, responsive, con microanimaciones y scroll independiente en ambos paneles.

---

## 3. Resolución de Problemas con IA (Debugging)

### Bug #1: Dependencias no instaladas en producción

**Problema detectado:** Al ejecutar `npm run build`, el bundler Vite (usando Rolldown internamente) arrojó:

```
Error: [vite]: Rolldown failed to resolve import "lucide-react"
Error: [vite]: Rolldown failed to resolve import "recharts"
```

El comando `npm install recharts lucide-react` inicial falló silenciosamente por un timeout de red en el entorno sandbox.

**Diagnóstico con IA:**

> **Prompt a Cursor:** "El build de Vite falla con 'Rolldown failed to resolve import lucide-react/recharts'. El output de npm install no mostró error pero tampoco confirmó que se instalaron los paquetes. ¿Cómo verifico si están en node_modules y cómo lo soluciono?"

**Respuesta del asistente:** Sugirió verificar con `ls node_modules | grep recharts` y confirmó que no estaban presentes. Recomendó volver a ejecutar los installs de forma separada para aislar cuál fallaba y con `required_permissions: ["full_network"]` para garantizar acceso a npm registry.

**Solución aplicada (sin escribir código manualmente):**
```bash
npm install lucide-react   # → added 1 package
npm install recharts       # → added 40 packages
npm run build              # → ✓ built in 621ms
```

**Lección:** En entornos con acceso de red restringido, los package managers pueden fallar silenciosamente. La IA ayudó a diagnosticar el problema sin necesidad de revisar manualmente los logs.

---

### Bug #2: Timeout en instalación inicial (experiencia de Vibe Coding)

**Problema:** El proceso `npm install -D tailwindcss postcss autoprefixer && npm install recharts lucide-react` tardó más de 4 minutos sin respuesta visible.

**Diagnóstico con IA:** Cursor monitoreó el archivo de terminal en background, identificó que el proceso llevaba `running_for_ms: 260000` sin output y sugirió matarlo y reintentar con permisos de red completos.

**Solución:** `kill <PID>` + reintentar con `required_permissions: ["full_network"]`, completándose en 35 segundos.

---

## 4. Funcionalidad de IA Implementada

### Motor NLP Local (`src/utils/textParser.js`)

La función `parseConsumption(text)` implementa un sistema de extracción de información basado en:

1. **Expresiones regulares semánticas**: Reconoce variantes de cada término en español (camioneta/camión/furgoneta/trailer), manejo de números con decimales (punto o coma), y frases contextuales ("gastamos X kWh", "consumimos X litros").

2. **Tolerancia a variaciones lingüísticas**: Acepta escritura informal, abreviaciones (kWh/kw/kilowatt), y contexto implícito.

3. **Generación de respuesta contextual** (`generateResponse()`): Produce texto markdown dinámico con el desglose, identificación de la categoría dominante y equivalencia en árboles necesarios para compensar.

**Extensión futura (producción):** Esta capa se reemplazaría por una llamada a `openai.chat.completions.create()` con un prompt estructurado que instruya al modelo a devolver JSON con las categorías y valores detectados, manteniendo la misma interfaz que consume `carbonCalculator.js`.

```javascript
// Integración OpenAI (preparada para producción)
const response = await openai.chat.completions.create({
  model: "gpt-4o-mini",
  messages: [
    { role: "system", content: SYSTEM_PROMPT_EXTRACTION },
    { role: "user", content: userText }
  ],
  response_format: { type: "json_object" }
});
const consumed = JSON.parse(response.choices[0].message.content);
```

---

## 5. Reflexión: Vibe Coding vs. Desarrollo Tradicional

| Aspecto | Desarrollo Tradicional | Vibe Coding con IA |
|---|---|---|
| Tiempo de setup | 2-4 horas | ~10 minutos |
| Diseño UI | Días de CSS manual | Iteraciones en lenguaje natural |
| Factores de emisión | Investigación bibliográfica manual | Prompt con fuentes específicas |
| Debugging | Revisar docs, Stack Overflow | Descripción del error → solución directa |
| Código total escrito manualmente | ~800 líneas | 0 líneas escritas a mano |
| Tiempo total del MVP | ~40 horas | ~3 horas |

### Conclusión

El Vibe Coding con Cursor permitió acelerar el desarrollo aproximadamente **13×** comparado con el desarrollo tradicional. La clave no fue "no escribir código", sino **dirigir la IA con prompts precisos y contexto técnico detallado**, como lo haría un arquitecto de software que delega implementación a su equipo manteniendo la visión técnica clara.

El rol del Vibe Coder es: definir la arquitectura, redactar prompts precisos, validar resultados, identificar errores conceptuales y iterar. La IA maneja la sintaxis; el humano mantiene la coherencia y la visión del producto.

---

## 6. Stack Tecnológico

| Capa | Tecnología |
|---|---|
| Runtime | Node.js v25.8.1 |
| Bundler | Vite v8.0.1 |
| UI Framework | React 19 |
| Estilos | Tailwind CSS 3 |
| Gráficas | Recharts 2 |
| Iconos | Lucide React |
| Renderizado Markdown | react-markdown |
| IDE con IA | Cursor (claude-4.6-sonnet) |

---

## 7. Cómo ejecutar el proyecto

```bash
# Clonar el repositorio
git clone <URL>
cd EcoTrack-AI

# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev
# → http://localhost:5173

# Build de producción
npm run build
npm run preview
```

---

*Bitácora generada como parte del Proyecto Integrador Capstone — Vibe Coding*
