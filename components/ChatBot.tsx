import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { MessageCircle, Send, X, Loader2 } from 'lucide-react';

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; text: string }[]>([
    { role: 'model', text: '¡Hola! Soy tu asistente virtual de MT multi_servicio. ¿En qué puedo ayudarte hoy? Puedes preguntarme sobre construcción, compra de terrenos o cómo colaborar.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          {
            role: 'user',
            parts: [{ text: userMessage }]
          }
        ],
        config: {
          systemInstruction: `Eres un asistente útil y amable para "MT multi_servicio", una página web que ayuda a migrantes de Mali en Europa a construir casas o comprar terrenos en Mali.
          
          Servicios principales:
          1. Construcción de casas (diseño, materiales, gestión).
          2. Venta de propiedades (casas y terrenos en Bamako, Kayes, Sikasso, etc.).
          3. Colaboración para proveedores de materiales, dueños de camiones, choferes y vendedores de casas.
          4. Seguimiento de proyectos online.

          Datos de Contacto Oficiales:
          - Mali (Bamako): +223 79 41 16 19
          - Francia (París): +33 605 89 07 46
          - España: +34 603 18 26 23
          - Email: Mahamadou28toure@gmail.com
          
          Responde de manera concisa, profesional y alentadora. Si te preguntan precios específicos, da rangos generales pero sugiere contactar directamente a los números proporcionados. Habla siempre en español, pero puedes saludar en Bambara (ej. "I ni sogoma") si es apropiado.`
        }
      });
      
      const text = response.text || "Lo siento, tuve un problema al procesar tu solicitud. Intenta de nuevo.";
      setMessages(prev => [...prev, { role: 'model', text }]);
    } catch (error) {
      console.error("Error calling Gemini:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Hubo un error de conexión. Por favor intenta más tarde." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-maliGreen hover:bg-green-600 text-white rounded-full p-4 shadow-lg transition-transform hover:scale-110 flex items-center justify-center"
        >
          <MessageCircle size={28} />
          <span className="ml-2 font-semibold hidden md:inline">Preguntas Frecuentes (IA)</span>
        </button>
      )}

      {isOpen && (
        <div className="bg-white rounded-lg shadow-2xl w-80 sm:w-96 flex flex-col border border-gray-200" style={{ height: '500px' }}>
          <div className="bg-maliGreen text-white p-4 rounded-t-lg flex justify-between items-center">
            <h3 className="font-bold flex items-center gap-2">
              <MessageCircle size={20} /> Asistente MT
            </h3>
            <button onClick={() => setIsOpen(false)} className="hover:text-gray-200">
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-lg text-sm ${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-br-none' 
                    : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none shadow-sm'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-200 p-3 rounded-lg rounded-bl-none shadow-sm flex items-center gap-2">
                  <Loader2 className="animate-spin text-maliGreen" size={16} />
                  <span className="text-xs text-gray-500">Escribiendo...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t border-gray-200 bg-white rounded-b-lg">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Escribe tu pregunta..."
                className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-maliGreen"
              />
              <button
                onClick={handleSend}
                disabled={loading || !input.trim()}
                className="bg-maliGreen text-white p-2 rounded-md hover:bg-green-600 disabled:opacity-50"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatBot;