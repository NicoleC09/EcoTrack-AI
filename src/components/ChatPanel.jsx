import { useState, useRef, useEffect, useCallback } from 'react';
import { Send, Leaf } from 'lucide-react';
import {
  WelcomeMessage,
  UserMessage,
  AssistantMessage,
  TypingIndicator,
} from './ChatMessage';
import { parseConsumption, generateResponse } from '../utils/textParser';
import { calculateEmissions } from '../utils/carbonCalculator';

const EXAMPLE_PROMPTS = [
  '5 camionetas de reparto y 300 kWh de electricidad',
  '200 km en 2 autos y 40 m³ de gas natural',
  '3 vuelos de negocios y 80 kg de residuos',
  '500 kWh de luz, 10 resmas de papel y 15 m³ de agua',
];

export default function ChatPanel({ onResult }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  const processMessage = useCallback(
    async (text) => {
      if (!text.trim()) return;

      // Agregar mensaje del usuario
      setMessages((prev) => [...prev, { type: 'user', text }]);
      setInput('');
      setIsTyping(true);

      // Simular latencia de análisis (experiencia de IA)
      await new Promise((r) => setTimeout(r, 900 + Math.random() * 600));

      // ── Análisis con IA ──
      const consumed = parseConsumption(text);
      const { total, breakdown, emissions } = calculateEmissions(consumed);
      const response = generateResponse(text, consumed, emissions);

      setIsTyping(false);
      setMessages((prev) => [...prev, { type: 'assistant', text: response }]);

      if (total > 0) {
        onResult({ total, breakdown, emissions, consumed });
      }
    },
    [onResult]
  );

  const handleSend = () => {
    if (!input.trim() || isTyping) return;
    processMessage(input);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleReset = () => {
    setMessages([]);
    setInput('');
    setIsTyping(false);
    onResult(null);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-eco-100 flex flex-col h-full overflow-hidden">

      {/* ── Header ── */}
      <div className="px-5 py-4 border-b border-eco-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-eco-100 rounded-full flex items-center justify-center">
            <Leaf size={16} className="text-eco-600" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-800">Asistente EcoTrack</p>
            <p className="text-xs text-eco-500">Análisis de lenguaje natural · IA activa</p>
          </div>
        </div>
        <button
          onClick={handleReset}
          className="text-xs text-eco-600 hover:text-eco-800 hover:bg-eco-50 px-3 py-1.5 rounded-lg transition-colors font-medium"
        >
          Nueva sesión
        </button>
      </div>

      {/* ── Mensajes ── */}
      <div className="flex-1 overflow-y-auto chat-scroll px-4 py-4 space-y-4">
        <WelcomeMessage />
        {messages.map((msg, i) =>
          msg.type === 'user' ? (
            <UserMessage key={i} text={msg.text} />
          ) : (
            <AssistantMessage key={i} text={msg.text} />
          )
        )}
        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* ── Prompts rápidos ── */}
      {messages.length === 0 && (
        <div className="px-4 pb-2">
          <p className="text-xs text-gray-400 mb-2">Ejemplos rápidos:</p>
          <div className="flex flex-wrap gap-1.5">
            {EXAMPLE_PROMPTS.map((p, i) => (
              <button
                key={i}
                onClick={() => processMessage(p)}
                className="text-xs bg-eco-50 hover:bg-eco-100 text-eco-700 px-2.5 py-1.5 rounded-lg transition-colors border border-eco-200 leading-tight text-left"
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Input ── */}
      <div className="px-4 pb-4 pt-2 border-t border-eco-100">
        <div className="flex gap-2 items-end">
          <textarea
            ref={inputRef}
            rows={2}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ej: Hoy usamos 5 camionetas y gastamos 200 kWh de electricidad..."
            disabled={isTyping}
            className="flex-1 resize-none rounded-xl border border-eco-200 bg-eco-50 px-4 py-3 text-sm text-gray-700
                       placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-eco-400 focus:border-transparent
                       transition-all disabled:opacity-50"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="w-11 h-11 bg-eco-600 hover:bg-eco-700 disabled:bg-eco-200 text-white rounded-xl
                       flex items-center justify-center transition-colors shadow-sm flex-shrink-0"
          >
            <Send size={18} />
          </button>
        </div>
        <p className="text-xs text-gray-400 mt-1.5 px-1">
          <kbd className="bg-gray-100 px-1 rounded text-gray-500 text-xs">Enter</kbd> enviar ·{' '}
          <kbd className="bg-gray-100 px-1 rounded text-gray-500 text-xs">Shift+Enter</kbd> nueva línea
        </p>
      </div>
    </div>
  );
}
