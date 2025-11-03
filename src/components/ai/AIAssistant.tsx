import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { useTranslation } from '../../hooks/useTranslation';
import { X, Send, Sparkles, User } from 'lucide-react';
import Button from '../common/Button';

interface AIAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  sender: 'user' | 'ai';
  text: string;
}

export default function AIAssistant({ isOpen, onClose }: AIAssistantProps) {
  const { t } = useTranslation();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  useEffect(() => {
    if (isOpen) {
      setMessages([
        { sender: 'ai', text: t('aiGreeting') }
      ]);
      setInput('');
      setError(null);
    }
  }, [isOpen, t]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { sender: 'user', text: input };
    const currentInput = input;
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setError(null);
    
    // Add a placeholder for AI response
    setMessages(prev => [...prev, { sender: 'ai', text: '' }]);

    try {
      const responseStream = await ai.models.generateContentStream({
        model: 'gemini-2.5-flash',
        contents: currentInput,
        config: {
          systemInstruction: 'You are an expert dairy farm assistant named Dairy Sathi. Your responses should be helpful, concise, and tailored for farmers in the Indian subcontinent. Use simple language.',
        }
      });

      for await (const chunk of responseStream) {
        const chunkText = chunk.text;
        setMessages(prev => {
            const newMessages = [...prev];
            const lastMessageIndex = newMessages.length - 1;
            if (newMessages[lastMessageIndex]?.sender === 'ai') {
                newMessages[lastMessageIndex].text += chunkText;
                return newMessages;
            }
            return prev;
        });
      }

    } catch (e) {
      console.error(e);
      const errorMessage = 'Sorry, something went wrong. Please try again.';
      setError(errorMessage);
      setMessages(prev => {
        const newMessages = [...prev];
        const lastMessageIndex = newMessages.length - 1;
        if (newMessages[lastMessageIndex]?.sender === 'ai' && newMessages[lastMessageIndex].text === '') {
            newMessages[lastMessageIndex].text = errorMessage;
        } else {
            newMessages.push({ sender: 'ai', text: errorMessage });
        }
        return newMessages;
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col" role="dialog" aria-modal="true">
      <header className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-blue-600" />
            <h2 className="text-xl font-bold">{t('aiAssistantTitle')}</h2>
        </div>
        <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-200" aria-label={t('closeMenu')}>
          <X className="w-6 h-6" />
        </button>
      </header>
      
      <main className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, index) => (
          <div key={index} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
            {msg.sender === 'ai' && (
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-5 h-5 text-blue-600" />
              </div>
            )}
            <div className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-2 rounded-lg ${
                msg.sender === 'user' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-gray-100 text-gray-800 rounded-bl-none'
            }`}>
              <p className="whitespace-pre-wrap">{msg.text || '...'}</p>
            </div>
             {msg.sender === 'user' && (
              <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
                <User className="w-5 h-5 text-gray-600" />
              </div>
            )}
          </div>
        ))}
        {isLoading && messages[messages.length - 1]?.sender === 'ai' && messages[messages.length - 1]?.text === '' && (
            <div className="flex items-start gap-3">
                 <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-5 h-5 text-blue-600" />
                </div>
                <div className="px-4 py-2 rounded-lg bg-gray-100 text-gray-800 rounded-bl-none">
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                        <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse delay-75"></span>
                        <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse delay-150"></span>
                    </div>
                </div>
            </div>
        )}
        <div ref={messagesEndRef} />
      </main>

      <footer className="p-4 border-t">
        {error && <p className="text-red-500 text-sm mb-2 text-center">{error}</p>}
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder={t('aiPlaceholder')}
            className="flex-1 w-full px-4 py-2 border bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={isLoading}
          />
          <Button onClick={handleSend} disabled={isLoading || !input.trim()} className="rounded-full w-10 h-10 p-0 flex items-center justify-center">
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </footer>
    </div>
  );
}