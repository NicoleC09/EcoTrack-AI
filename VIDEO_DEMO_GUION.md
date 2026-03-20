# 🎬 Guión del Video Demo — EcoTrack AI
> Duración objetivo: 1:45 – 2:00 minutos | Herramienta sugerida: OBS Studio / Loom

---

## Antes de grabar — Checklist

- [ ] App corriendo en `http://localhost:5173`
- [ ] Navegador en pantalla completa, barra de herramientas oculta
- [ ] Zoom del navegador al 110% para mejor visibilidad
- [ ] Cursor del mouse visible y de buen tamaño
- [ ] Ventana de Cursor IDE abierta en segundo plano (para mostrar el código)
- [ ] Micrófono funcionando (opcional: grabar voz o usar subtítulos)

---

## Guión por segmentos

---

### SEGMENTO 1 — Introducción (0:00 – 0:20)

**Pantalla:** Slide de título o pantalla de inicio de la app

**Narración (voz o subtítulos):**
> *"Este es EcoTrack AI, un MVP desarrollado en menos de 3 horas usando Vibe Coding con Cursor. La app permite a pequeños negocios calcular su huella de carbono describiendo sus actividades en lenguaje natural — sin formularios, sin tecnicismos."*

**Acciones en pantalla:**
- Mostrar la URL: localhost:5173
- Hacer scroll lento para que se vea el header y el layout completo
- Señalar las dos columnas: chat a la izquierda, resultados a la derecha

---

### SEGMENTO 2 — Primera consulta en vivo (0:20 – 0:50)

**Pantalla:** Chat de EcoTrack AI

**Narración:**
> *"Vamos a simular el día de trabajo de una empresa de distribución. Simplemente le describo al asistente las actividades del día..."*

**Acciones en pantalla:**
1. Hacer clic en el área de texto del chat
2. Escribir lentamente (para que se vea): `"Hoy usamos 5 camionetas de reparto y gastamos 300 kWh de electricidad"`
3. Presionar Enter
4. Señalar el indicador de "escritura" (3 puntos pulsantes): *"La IA está analizando el texto..."*
5. Cuando aparezca la respuesta, señalar el panel derecho que se llena automáticamente
6. Señalar: el total de CO₂e, la gráfica donut, el desglose por categorías

**Narración mientras aparecen los resultados:**
> *"El motor de NLP extrae automáticamente las categorías: 5 camionetas, 300 kWh. Aplica factores de emisión reales del IPCC y SEMARNAT. En el panel derecho vemos el total, la distribución en la gráfica, y el nivel de impacto."*

---

### SEGMENTO 3 — Segunda consulta (demuestra versatilidad) (0:50 – 1:10)

**Pantalla:** Chat — segunda consulta

**Narración:**
> *"Ahora agrego más actividades de la misma jornada..."*

**Acciones en pantalla:**
1. Escribir en el chat: `"También tuvimos 2 vuelos de negocios y generamos 80 kg de residuos"`
2. Presionar Enter y esperar respuesta
3. Señalar que el panel derecho se actualiza con los nuevos datos
4. Hover sobre la gráfica para mostrar el tooltip personalizado
5. Señalar la tarjeta verde oscura de recomendaciones al final

**Narración:**
> *"Cada mensaje actualiza el análisis en tiempo real. Las recomendaciones son contextuales — se enfocan en las categorías con mayor impacto."*

---

### SEGMENTO 4 — Detrás del código (Vibe Coding) (1:10 – 1:35)

**Pantalla:** Alternar entre la app y Cursor IDE

**Narración:**
> *"¿Cómo se construyó esto? Con Vibe Coding. Aquí está el archivo textParser.js — generado íntegramente por la IA de Cursor a partir de un prompt en lenguaje natural."*

**Acciones en pantalla:**
1. Alt+Tab a Cursor IDE
2. Abrir `src/utils/textParser.js` — mostrar las expresiones regulares
3. Señalar los comentarios del archivo: *"La IA documentó automáticamente cada factor con su fuente"*
4. Abrir `src/utils/carbonCalculator.js` — mostrar EMISSION_FACTORS
5. Volver al navegador con la app

**Narración:**
> *"Todo el código — más de 700 líneas distribuidas en 7 archivos — fue generado mediante prompts específicos. El desarrollador dirigió la arquitectura; la IA implementó cada componente."*

---

### SEGMENTO 5 — Cierre y reflexión (1:35 – 2:00)

**Pantalla:** App corriendo + slide de cierre opcional

**Acciones en pantalla:**
1. Hacer clic en "Nueva sesión" para demostrar el reset
2. Hacer clic en uno de los prompts de ejemplo para mostrar esa funcionalidad
3. Mostrar brevemente el resultado final

**Narración:**
> *"EcoTrack AI demuestra que el Vibe Coding no es magia — es arquitectura clara más prompts precisos. Lo que habría tomado 35-40 horas de desarrollo tradicional se logró en 3 horas, con calidad de producción."*

> *"El stack: React 19, Vite, Tailwind CSS, Recharts. El resultado: un MVP funcional, desplegable, con datos reales del IPCC. Esto es lo que el Vibe Coding hace posible."*

---

## Tips para la grabación

- **Velocidad:** Escribe los mensajes lentamente para que el espectador los pueda leer
- **Pausa después de resultados:** Deja 2-3 segundos después de que aparezcan los resultados para que el espectador los procese
- **Zoom a la gráfica:** Haz zoom con Ctrl+scroll cuando señales la gráfica donut
- **Cursor visible:** Mueve el cursor suavemente para señalar cada elemento, no rápido
- **Subtítulos:** Si no narras en vivo, agrega subtítulos — hace el video más profesional

## Herramientas recomendadas para grabar

| Herramienta | Plataforma | Costo |
|---|---|---|
| **OBS Studio** | Linux/Win/Mac | Gratuito |
| **Loom** | Web/Desktop | Gratuito (básico) |
| **SimpleScreenRecorder** | Linux | Gratuito |
| **Kazam** | Linux | Gratuito |

```bash
# Instalar SimpleScreenRecorder en Arch Linux
sudo pacman -S simplescreenrecorder
```

---

*Guión para Video Demo — EcoTrack AI Capstone 2026*
