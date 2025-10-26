'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function ChatPage() {
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<Array<{role: string, content: string}>>([
    { role: 'assistant', content: 'Hello! I\'m your AI tutor. How can I help you today?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!message.trim()) return;
    
    // Add user message to chat
    const userMessage = { role: 'user', content: message };
    setChatHistory(prev => [...prev, userMessage]);
    setMessage('');
    setIsLoading(true);
    
    try {
      // Call mock API endpoint
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: message,
          conversationHistory: chatHistory,
          learningStyle: 'visual',
          subject: 'General',
          difficulty: 'intermediate'
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to get response');
      }
      
      const data = await response.json();
      
      // Add AI response to chat
      setChatHistory(prev => [...prev, { role: 'assistant', content: data.content }]);
    } catch (error) {
      console.error('Error getting AI response:', error);
      // Add mock response for testing when backend is not available
      setChatHistory(prev => [...prev, { 
        role: 'assistant', 
        content: 'I understand your question. This is a mock response since the backend API is not connected yet. Once the backend is running, you\'ll get real AI-generated responses here.' 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-blue-600 text-white p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <Link href="/" className="text-xl font-bold">AI Tutor</Link>
          <nav>
            <ul className="flex space-x-4">
              <li><Link href="/" className="hover:underline">Home</Link></li>
              <li><Link href="/chat" className="hover:underline font-bold">Chat</Link></li>
              <li><Link href="/learning-plan" className="hover:underline">Learning Plan</Link></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Chat Container */}
      <div className="flex-1 overflow-auto p-4 container mx-auto max-w-4xl">
        <div className="bg-white rounded-lg shadow-md p-4 h-full flex flex-col">
          {/* Chat Messages */}
          <div className="flex-1 overflow-auto mb-4 space-y-4 p-4">
            {chatHistory.map((msg, index) => (
              <div 
                key={index} 
                className={`p-3 rounded-lg max-w-[80%] ${
                  msg.role === 'user' 
                    ? 'bg-blue-500 text-white ml-auto' 
                    : 'bg-gray-200 text-gray-800'
                }`}
              >
                {msg.content}
              </div>
            ))}
            {isLoading && (
              <div className="bg-gray-200 text-gray-800 p-3 rounded-lg max-w-[80%] animate-pulse">
                AI is thinking...
              </div>
            )}
          </div>

          {/* Message Input */}
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask your AI tutor a question..."
              className="flex-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button 
              type="submit" 
              disabled={isLoading || !message.trim()}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:bg-blue-300"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}