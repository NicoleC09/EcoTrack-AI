import ReactMarkdown from 'react-markdown';

const WELCOME_MESSAGE = `¡Hola! Soy tu asistente **EcoTrack AI** 🌿

Estoy aquí para ayudarte a medir la **huella de carbono** de tu negocio de forma rápida y sencilla.

Solo cuéntame en lenguaje natural las actividades del día. Por ejemplo:

- *"Hoy usamos 5 camionetas de reparto y gastamos 200 kWh de electricidad"*
- *"Recorrimos 450 km en total y consumimos 30 m³ de gas natural"*
- *"Tuvimos 3 vuelos de negocios y generamos 120 kg de residuos"*

¿De qué actividades quieres calcular la huella hoy?`;

export function WelcomeMessage() {
  return (
    <div className="message-bubble flex gap-3">
      <div className="w-8 h-8 rounded-full bg-eco-100 flex items-center justify-center text-base flex-shrink-0 mt-1">
        🌿
      </div>
      <div className="max-w-[85%] bg-eco-50 border border-eco-200 rounded-2xl rounded-tl-sm px-4 py-3">
        <div className="text-sm text-gray-700 max-w-none">
          <ReactMarkdown
            components={{
              p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
              ul: ({ children }) => <ul className="list-disc list-inside space-y-1 my-2">{children}</ul>,
              li: ({ children }) => <li className="text-sm">{children}</li>,
              strong: ({ children }) => <strong className="font-semibold text-eco-700">{children}</strong>,
              em: ({ children }) => <em className="text-gray-500 not-italic text-xs">{children}</em>,
            }}
          >
            {WELCOME_MESSAGE}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
}

export function UserMessage({ text }) {
  return (
    <div className="message-bubble flex gap-3 justify-end">
      <div className="max-w-[80%] bg-eco-600 text-white rounded-2xl rounded-tr-sm px-4 py-3">
        <p className="text-sm whitespace-pre-wrap leading-relaxed">{text}</p>
      </div>
      <div className="w-8 h-8 rounded-full bg-eco-700 flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-1">
        Tú
      </div>
    </div>
  );
}

export function AssistantMessage({ text }) {
  return (
    <div className="message-bubble flex gap-3">
      <div className="w-8 h-8 rounded-full bg-eco-100 flex items-center justify-center text-base flex-shrink-0 mt-1">
        🌿
      </div>
      <div className="max-w-[85%] bg-white border border-eco-100 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
        <div className="text-sm text-gray-700 max-w-none">
          <ReactMarkdown
            components={{
              p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
              ul: ({ children }) => <ul className="list-disc list-inside space-y-1 my-2">{children}</ul>,
              li: ({ children }) => <li className="text-sm">{children}</li>,
              strong: ({ children }) => <strong className="font-semibold text-eco-700">{children}</strong>,
            }}
          >
            {text}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
}

export function TypingIndicator() {
  return (
    <div className="flex gap-3">
      <div className="w-8 h-8 rounded-full bg-eco-100 flex items-center justify-center text-base flex-shrink-0">
        🌿
      </div>
      <div className="bg-white border border-eco-100 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
        <div className="flex gap-1 items-center h-4">
          <span className="typing-dot w-2 h-2 bg-eco-400 rounded-full inline-block" />
          <span className="typing-dot w-2 h-2 bg-eco-400 rounded-full inline-block" />
          <span className="typing-dot w-2 h-2 bg-eco-400 rounded-full inline-block" />
        </div>
      </div>
    </div>
  );
}
