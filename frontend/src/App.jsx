import React, { useState } from "react";
import { chatService } from "./services/api";
import { useSpeechToText } from "./hooks/useSpeechToText";
import { useSpeechSynthesis } from "./hooks/useSpeechSynthesis";
import ChatContainer from "./components/Chat/ChatContainer";
import MicButton from "./components/Controls/MicButton";

const App = () => {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello! I am your AI English Coach. Ready to practice?" }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const { speak } = useSpeechSynthesis();

  const handleUserTranscript = async (text) => {
    // Add user message
    setMessages((prev) => [...prev, { sender: "user", text }]);
    setIsLoading(true);

    // Get AI response
    const data = await chatService.sendMessage(text);
    
    // Add bot message and speak
    setMessages((prev) => [...prev, { sender: "bot", text: data.reply }]);
    speak(data.reply);
    setIsLoading(false);
  };

  const { isListening, startListening } = useSpeechToText(handleUserTranscript);

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white flex flex-col font-sans selection:bg-purple-500/30">
      {/* Header */}
      <header className="p-6 border-b border-gray-800 backdrop-blur-xl sticky top-0 z-50 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
          <h1 className="text-xl font-bold tracking-tighter bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            LEXICON AI
          </h1>
        </div>
        <span className="text-xs text-gray-500 font-mono">V.2.0.4-STABLE</span>
      </header>

      {/* Main Chat Area */}
      <main className="flex-1 max-w-4xl w-full mx-auto flex flex-col overflow-hidden">
        
        <p className="bg-blue-500 text-white">Blue Background</p>
        <ChatContainer messages={messages} isTyping={isLoading} />
        
        {/* Controls Area */}
        <div className="p-8 flex justify-center border-t border-gray-800/50 bg-gradient-to-t from-black to-transparent">
          <MicButton 
            isListening={isListening} 
            onClick={startListening} 
            isLoading={isLoading} 
          />
        </div>
      </main>
    </div>
  );
};

export default App;