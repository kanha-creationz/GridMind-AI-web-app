import React, { useState } from 'react';
import { Bot, Send, Sparkles, User, RefreshCw, AlertCircle } from 'lucide-react';
import { SimulationBadge } from '../common/SimulationBadge';

interface AiAssistantViewProps {
  onSendMessage: (message: string) => Promise<{ reply: string; contextInjected: boolean }>;
  currentReading: any;
  userProfile: any;
}

export const AiAssistantView: React.FC<AiAssistantViewProps> = ({
  onSendMessage,
  currentReading,
  userProfile,
}) => {
  const [inputMessage, setInputMessage] = useState('');
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string; timestamp: string }>>([
    {
      sender: 'ai',
      text: `Hello Dr. Souradeep! I am **GridMind AI**, your Smart Grid Energy Assistant.

I am connected in real-time to your smart meter telemetry and Genetic Algorithm dynamic pricing engine.

Your current gross load is **${currentReading?.grossDemandKwh || 8.42} kWh**, offset by **${currentReading?.solarGenKwh || 5.18} kWh** solar PV generation, leaving a **Net Grid Demand of ${currentReading?.netDemandKwh || 3.24} kWh** at **₹${currentReading?.pricePerKwh || 4.26}/kWh**.

How can I assist you with your energy decisions today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [loading, setLoading] = useState(false);

  const suggestedQueries = [
    'Why is my electricity price higher or lower right now?',
    'When should I run my washing machine for maximum savings?',
    'Explain how Net Demand is calculated from my solar PV array.',
    'How much money have I saved today?',
  ];

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || inputMessage;
    if (!query.trim() || loading) return;

    const userMsg = {
      sender: 'user' as const,
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setLoading(true);

    try {
      const result = await onSendMessage(query);
      const aiMsg = {
        sender: 'ai' as const,
        text: result.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: 'I apologize, I experienced a network interruption. Please try asking your question again.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100">
            <Bot className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <span>GridMind AI Smart Assistant</span>
              <SimulationBadge type="simulation" label="Gemini Grounded" />
            </h1>
            <p className="text-xs text-slate-500 font-medium">
              Live Injected Context: Consumption {currentReading?.grossDemandKwh || 8.42} kWh | Solar {currentReading?.solarGenKwh || 5.18} kWh | Net {currentReading?.netDemandKwh || 3.24} kWh | Rate ₹{currentReading?.pricePerKwh || 4.26}/kWh
            </p>
          </div>
        </div>
      </div>

      {/* Suggested Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {suggestedQueries.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(q)}
            className="whitespace-nowrap px-3.5 py-1.5 rounded-full bg-white hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 border border-slate-200 text-xs font-semibold transition-all shrink-0 shadow-2xs"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Messages Thread */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm h-[480px] overflow-y-auto space-y-4">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex gap-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {m.sender === 'ai' && (
              <div className="h-8 w-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 border border-indigo-100 font-bold">
                <Bot className="h-4 w-4" />
              </div>
            )}

            <div
              className={`max-w-[80%] p-4 rounded-2xl text-xs leading-relaxed ${
                m.sender === 'user'
                  ? 'bg-indigo-600 text-white font-medium rounded-br-none shadow-xs'
                  : 'bg-slate-50 text-slate-800 border border-slate-200 rounded-bl-none whitespace-pre-wrap'
              }`}
            >
              <div>{m.text}</div>
              <div className={`mt-1.5 text-[10px] ${m.sender === 'user' ? 'text-indigo-100 text-right' : 'text-slate-400 font-medium'}`}>
                {m.timestamp}
              </div>
            </div>

            {m.sender === 'user' && (
              <div className="h-8 w-8 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0 font-extrabold text-xs">
                SM
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 p-2">
            <Sparkles className="h-4 w-4 animate-spin text-indigo-600" />
            <span>GridMind AI is analyzing live grid context & running Gemini model...</span>
          </div>
        )}
      </div>

      {/* Input Box */}
      <div className="flex gap-2">
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask GridMind AI about energy prices, savings, or appliance scheduling..."
          className="flex-1 p-3.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none shadow-xs"
        />
        <button
          onClick={() => handleSend()}
          disabled={loading || !inputMessage.trim()}
          className="px-5 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold text-xs transition-all shadow-sm shadow-indigo-100 flex items-center gap-1.5"
        >
          <Send className="h-4 w-4" />
          <span className="hidden sm:inline">Send</span>
        </button>
      </div>
    </div>
  );
};
