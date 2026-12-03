import React, { useState } from 'react';
import { X, Sparkles, Send, Bot, User, ShieldCheck, Zap, AlertTriangle, RefreshCw } from 'lucide-react';
import { useGeminiAPIContext } from '../../gemini/contexts/GeminiAPIContext';
import { COMPANY_INFO } from '../data/roofingWebsiteData';

interface AiRoofAdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookInspection: () => void;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'm-1',
    sender: 'assistant',
    text: `Hello! I'm the Nimbus Roofing AI Storm & Insurance Advisor, trained on Texas Insurance Code (HB 2102), Xactimate storm line items, and North Texas hail damage criteria under Licensed Texas Adjuster #2820344 (Dustin Moore).\n\nHow can I assist you with your roof, recent Collin/Denton county storm damage, or insurance claim today?`,
    timestamp: 'Just now'
  }
];

export const AiRoofAdvisorModal: React.FC<AiRoofAdvisorModalProps> = ({
  isOpen,
  onClose,
  onBookInspection
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputPrompt, setInputPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { client } = useGeminiAPIContext();

  if (!isOpen) return null;

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputPrompt;
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputPrompt('');
    setIsLoading(true);

    try {
      if (client) {
        const systemInstruction = `You are the expert AI Roofing & Insurance Claim Advisor for Nimbus Roofing (McKinney, TX, phone: (214) 612-6696, founder Dustin Moore, Texas Licensed Insurance Adjuster #2820344).
You provide authoritative, clear, and professional guidance on:
- Texas hail and storm damage identification (shingle granule loss, fiberglass mat fractures, soft metal dents on AC units, gutters).
- Class 4 impact resistant shingles (e.g. Owens Corning Duration STORM, GAF Timberline ArmorShield II) and the 15-30% annual Texas insurance premium discounts.
- Texas House Bill 2102 (HB 2102), explaining why waiving deductibles is illegal in Texas and how Nimbus provides honest, legal, and compliant financing/restoration.
- Working directly with insurance adjusters using Xactimate estimates and code upgrades (drip edge, synthetic underlayment, ridge ventilation).
- Serving North Texas cities: McKinney, Frisco, Plano, Prosper, Celina, Allen, Little Elm, Anna, Melissa.
Keep your answers helpful, conversational, and direct with high-value technical roofing precision. Suggest scheduling a free 21-point drone inspection or calling (214) 612-6696 when appropriate.`;

        // Send the full conversation so the advisor keeps context across turns,
        // and keep the persona in systemInstruction instead of the user prompt.
        const history = [...messages, userMsg]
          .filter((m) => m.id !== 'm-1')
          .map((m) => ({ role: m.sender === 'user' ? 'user' : 'model', parts: [{ text: m.text }] }));
        // NOTE: `client` is the GenAIGeminiClient wrapper (generateContent(model, contents, config)),
        // not the raw GoogleGenAI SDK. The previous `client.models.generateContent` call always threw,
        // so every answer came from the canned fallback below.
        const response = await client.generateContent(
          'gemini-3.8-flash',
          history,
          { systemInstruction, temperature: 0.4 }
        );

        const replyText = response.text || 'I recommend having Dustin Moore or our certified team perform a free 21-point drone inspection to verify the exact condition of your roof.';

        const botMsg: ChatMessage = {
          id: `b-${Date.now()}`,
          sender: 'assistant',
          text: replyText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages((prev) => [...prev, botMsg]);
      } else {
        // Fallback simulation
        setTimeout(() => {
          const botMsg: ChatMessage = {
            id: `b-${Date.now()}`,
            sender: 'assistant',
            text: `Based on Texas insurance standards and Xactimate restoration protocols, hail over 1.25" creates micro-fractures in shingle fiberglass that compromise waterproofing. Dustin Moore (Licensed Texas Adjuster #2820344) can conduct a free 21-point drone roof scan for your property to document all collateral damages for your carrier. Would you like to schedule your free inspection?`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          };
          setMessages((prev) => [...prev, botMsg]);
        }, 800);
      }
    } catch (err) {
      console.error('Gemini error:', err);
      const botMsg: ChatMessage = {
        id: `b-${Date.now()}`,
        sender: 'assistant',
        text: `Our team specializes in complete storm damage restoration across McKinney, Frisco, and Plano. Call Dustin Moore directly at ${COMPANY_INFO.phone} or book your free inspection online!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickQuestions = [
    'How do I know if I have hail damage from the recent storm?',
    'What is Texas HB 2102 regarding deductibles?',
    'How much do Class 4 shingles save on insurance?',
    'What should I do if my insurance company only approved a spot repair?'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden text-slate-100 flex flex-col h-[85vh]">
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-blue-900/80 to-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-gradient-to-tr from-blue-500 to-indigo-500 rounded-xl text-white shadow-lg">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-bold text-base text-white">Nimbus AI Storm & Insurance Advisor</h3>
                <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-mono px-2 py-0.5 rounded-full border border-emerald-500/40">
                  Gemini 3.8 Flash
                </span>
              </div>
              <p className="text-[11px] text-slate-400">Powered by Dustin Moore, Licensed Texas Adjuster #2820344</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Message Thread */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs sm:text-sm">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start space-x-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'assistant' && (
                <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center text-white flex-shrink-0 mt-0.5">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
              )}

              <div
                className={`max-w-[85%] p-3.5 rounded-2xl ${
                  msg.sender === 'user'
                    ? 'bg-blue-600 text-white rounded-tr-none'
                    : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-tl-none space-y-1'
                }`}
              >
                <div className="whitespace-pre-line leading-relaxed">{msg.text}</div>
                <div
                  className={`text-[9px] mt-1 font-mono ${
                    msg.sender === 'user' ? 'text-blue-200 text-right' : 'text-slate-500'
                  }`}
                >
                  {msg.timestamp}
                </div>
              </div>

              {msg.sender === 'user' && (
                <div className="w-7 h-7 rounded-lg bg-slate-800 flex items-center justify-center text-slate-300 flex-shrink-0 mt-0.5">
                  <User className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center space-x-2 text-xs text-blue-400 p-2">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Analyzing Texas building codes & insurance guidelines...</span>
            </div>
          )}
        </div>

        {/* Suggested Quick Prompts */}
        <div className="px-4 py-2 bg-slate-950/60 border-t border-slate-800/80 flex items-center gap-1.5 overflow-x-auto text-[11px] whitespace-nowrap">
          {quickQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(q)}
              className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-lg border border-slate-800 transition-colors"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-slate-950 border-t border-slate-800 flex items-center space-x-2">
          <input
            type="text"
            placeholder="Ask about hail damage, insurance claims, Class 4 shingles..."
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSendMessage();
            }}
            className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={isLoading || !inputPrompt.trim()}
            className="p-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-xl transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

        {/* Footer CTA */}
        <div className="p-2 bg-slate-900 border-t border-slate-800 flex items-center justify-between text-xs px-4">
          <span className="text-[11px] text-slate-400">Prefer human adjuster consultation?</span>
          <button
            onClick={() => {
              onClose();
              onBookInspection();
            }}
            className="text-blue-400 hover:text-blue-300 font-bold underline"
          >
            Book 21-Point Inspection
          </button>
        </div>
      </div>
    </div>
  );
};
