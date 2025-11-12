import { useState, useEffect, useRef } from "react";
import assistantAPI from "../../../lib/api/assistant.js";

const AssistantChat = () => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [conversationId, setConversationId] = useState(null);
  const [symptoms, setSymptoms] = useState([]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    initializeConversation();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const initializeConversation = async () => {
    try {
      const patientData = JSON.parse(localStorage.getItem('user') || '{}');
      const conversation = await assistantAPI.startConversation(patientData);
      setConversationId(conversation.id);

      setMessages([{
        id: 1,
        type: 'assistant',
        content: "Hello! I'm your AI health assistant. I'm here to help you understand your symptoms and connect you with the right healthcare professional. Please describe what you're experiencing.",
        timestamp: new Date()
      }]);
    } catch (error) {
      console.error('Failed to initialize conversation:', error);
      setMessages([{
        id: 1,
        type: 'assistant',
        content: "I'm having trouble connecting right now. Please try again later or contact support if the issue persists.",
        timestamp: new Date()
      }]);
    }
  };

  const sendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage("");
    setIsLoading(true);

    try {
      const response = await assistantAPI.sendMessage(
        conversationId,
        inputMessage,
        symptoms
      );

      const assistantMessage = {
        id: Date.now() + 1,
        type: 'assistant',
        content: response.message,
        recommendations: response.recommendations,
        urgency: response.urgency,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);

      if (response.extractedSymptoms) {
        setSymptoms(prev => [...prev, ...response.extractedSymptoms]);
      }

    } catch (error) {
      console.error('Failed to send message:', error);
      const errorMessage = {
        id: Date.now() + 1,
        type: 'assistant',
        content: "I'm sorry, I encountered an error. Please try again.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative z-[100]">
      <div className="glass-panel max-w-4xl w-full p-0 overflow-hidden">

        {/* Header */}
        <div className="bg-blue-600 text-white p-4">
          <h2 className="text-xl font-semibold">AI Health Assistant</h2>
          <p className="text-blue-100 text-sm">Get help understanding your symptoms</p>
        </div>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-[400px]">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[70%] p-3 rounded-lg ${
                  message.type === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-800'
                }`}
              >
                <p>{message.content}</p>

                {message.recommendations && (
                  <div className="mt-2 p-2 bg-blue-50 rounded border">
                    <p className="font-semibold text-blue-800">Recommendations:</p>
                    <ul className="list-disc list-inside text-sm">
                      {message.recommendations.map((rec, index) => (
                        <li key={index}>{rec}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {message.urgency && (
                  <div className={`mt-2 p-2 rounded text-sm ${
                    message.urgency === 'emergency' ? 'bg-red-100 text-red-800' :
                    message.urgency === 'urgent' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    <strong>Urgency: </strong>{message.urgency}
                  </div>
                )}

                <p className="text-xs mt-2 opacity-70">
                  {message.timestamp.toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-100 text-gray-800 p-3 rounded-lg">
                <div className="flex items-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                  <span>AI is thinking...</span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="border-t p-4 bg-white/50 backdrop-blur-lg">
          <div className="flex space-x-2">
            <textarea
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Describe your symptoms or ask a question..."
              className="glass-input flex-1 resize-none"
              rows="3"
              disabled={isLoading}
            />
            <button
              onClick={sendMessage}
              disabled={!inputMessage.trim() || isLoading}
              className="glass-btn glass-btn-primary"
            >
              Send
            </button>
          </div>

          <p className="text-xs text-gray-500 mt-2">
            This is not professional medical advice. For emergencies, call emergency services immediately.
          </p>
        </div>

      </div>
    </div>
  );
};

export default AssistantChat;
