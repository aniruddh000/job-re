"use client";

import React, { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User, Minimize2, Maximize2 } from "lucide-react";

export default function Chatbot({ language, theme }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: language === 'hi' 
        ? "नमस्ते! मैं Vritti AI असिस्टेंट हूं। मैं आपकी करियर यात्रा में मदद कर सकता हूं। आप मुझसे इंटरव्यू की तैयारी, इंटर्नशिप खोजने, या स्किल डेवलपमेंट के बारे में पूछ सकते हैं।"
        : "Hi! I'm Vritti AI Assistant. I can help you with your career journey. You can ask me about interview preparation, finding internships, or skill development.",
      sender: "bot",
      timestamp: new Date().toLocaleTimeString()
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const predefinedResponses = {
    en: {
      interview: "Here are some tips for PM interviews: 1) Practice the STAR method for behavioral questions 2) Study product case studies 3) Prepare technical scenarios 4) Research the company's products. Would you like me to schedule a mock interview for you?",
      internship: "I can help you find internships! Based on your profile, I recommend applying to Google, Microsoft, and Amazon. Your data analytics skills are particularly strong. Shall I show you matching opportunities?",
      skills: "To improve your PM skills, focus on: 1) Data Analytics (you're at 92% - excellent!) 2) User Research (78% - room for improvement) 3) Technical Writing (70% - practice more). I can recommend specific courses for each area.",
      salary: "Based on current market trends, PM salaries in India range from ₹8-12L for entry level, ₹15-25L for mid-level, and ₹30-50L for senior positions. Your current trajectory looks promising!",
      company: "Top hiring companies for PMs include Google (₹32L avg), Microsoft (₹28L avg), Amazon (₹25L avg), and Meta (₹35L avg). Each has different interview styles - would you like specific preparation tips?",
      default: "I can help you with interview preparation, internship search, skill development, salary insights, and company information. What would you like to know more about?"
    },
    hi: {
      interview: "PM इंटरव्यू के लिए टिप्स: 1) व्यवहारिक प्रश्नों के लिए STAR विधि का अभ्यास करें 2) प्रोडक्ट केस स्टडी का अध्ययन करें 3) तकनीकी परिदृश्यों की तैयारी करें 4) कंपनी के प्रोडक्ट्स पर रिसर्च करें। क्या आप चाहते हैं कि मैं आपके लिए मॉक इंटरव्यू शेड्यूल करूं?",
      internship: "मैं आपको इंटर्नशिप खोजने में मदद कर सकता हूं! आपके प्रोफाइल के आधार पर, मैं Google, Microsoft, और Amazon में आवेदन करने की सिफारिश करता हूं। आपके डेटा एनालिटिक्स स्किल्स काफी मजबूत हैं। क्या मैं आपको मैचिंग अवसर दिखाऊं?",
      skills: "अपने PM स्किल्स बेहतर बनाने के लिए, इन पर ध्यान दें: 1) डेटा एनालिटिक्स (आप 92% पर हैं - बेहतरीन!) 2) यूजर रिसर्च (78% - सुधार की गुंजाइश) 3) तकनीकी राइटिंग (70% - और अभ्यास करें)। मैं हर क्षेत्र के लिए विशिष्ट कोर्स सुझा सकता हूं।",
      salary: "वर्तमान बाजार के रुझान के आधार पर, भारत में PM की सैलरी एंट्री लेवल के लिए ₹8-12L, मिड-लेवल के लिए ₹15-25L, और सीनियर पोजीशन के लिए ₹30-50L तक है। आपका वर्तमान ट्रैजेक्टरी आशाजनक लग रहा है!",
      company: "PM के लिए टॉप हायरिंग कंपनियों में Google (₹32L औसत), Microsoft (₹28L औसत), Amazon (₹25L औसत), और Meta (₹35L औसत) शामिल हैं। हर कंपनी का अलग इंटरव्यू स्टाइल है - क्या आप विशिष्ट तैयारी के टिप्स चाहेंगे?",
      default: "मैं इंटरव्यू की तैयारी, इंटर्नशिप खोज, स्किल डेवलपमेंट, सैलरी इनसाइट्स, और कंपनी की जानकारी में आपकी मदद कर सकता हूं। आप किस बारे में और जानना चाहेंगे?"
    }
  };

  const getResponse = (message) => {
    const lowerMessage = message.toLowerCase();
    const responses = predefinedResponses[language];
    
    if (lowerMessage.includes('interview') || lowerMessage.includes('इंटरव्यू')) {
      return responses.interview;
    } else if (lowerMessage.includes('internship') || lowerMessage.includes('इंटर्नशिप')) {
      return responses.internship;
    } else if (lowerMessage.includes('skill') || lowerMessage.includes('स्किल')) {
      return responses.skills;
    } else if (lowerMessage.includes('salary') || lowerMessage.includes('सैलरी') || lowerMessage.includes('वेतन')) {
      return responses.salary;
    } else if (lowerMessage.includes('company') || lowerMessage.includes('कंपनी')) {
      return responses.company;
    } else {
      return responses.default;
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      text: inputMessage,
      sender: "user",
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage("");
    setIsTyping(true);

    // Simulate AI typing delay
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        text: getResponse(inputMessage),
        sender: "bot",
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickActions = [
    {
      text: language === 'hi' ? 'इंटरव्यू टिप्स' : 'Interview Tips',
      action: () => setInputMessage(language === 'hi' ? 'इंटरव्यू की तैयारी कैसे करें?' : 'How to prepare for interviews?')
    },
    {
      text: language === 'hi' ? 'इंटर्नशिप खोजें' : 'Find Internships',
      action: () => setInputMessage(language === 'hi' ? 'मुझे इंटर्नशिप खोजने में मदद करें' : 'Help me find internships')
    },
    {
      text: language === 'hi' ? 'स्किल्स बेहतर करें' : 'Improve Skills',
      action: () => setInputMessage(language === 'hi' ? 'मैं अपने स्किल्स कैसे बेहतर कर सकता हूं?' : 'How can I improve my skills?')
    }
  ];

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 w-16 h-16 ${
          theme === 'dark' ? 'bg-[#FF6B35] hover:bg-[#E55A2B]' : 'bg-[#FF6B35] hover:bg-[#E55A2B]'
        } text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center z-50 group`}
      >
        <MessageCircle className="h-6 w-6" />
        <div className={`absolute bottom-full right-0 mb-2 px-3 py-1 ${
          theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-gray-900 text-white'
        } text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap`}>
          {language === 'hi' ? 'Vritti AI असिस्टेंट' : 'Vritti AI Assistant'}
        </div>
      </button>
    );
  }

  return (
    <div className={`fixed bottom-6 right-6 z-50 transition-all duration-300 ${
      isMinimized ? 'w-80 h-16' : 'w-96 h-[600px]'
    }`}>
      <div className={`h-full ${
        theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      } border rounded-2xl shadow-2xl flex flex-col overflow-hidden`}>
        {/* Header */}
        <div className={`p-4 ${
          theme === 'dark' ? 'bg-gray-900 border-gray-700' : 'bg-[#FF6B35] text-white'
        } border-b flex items-center justify-between`}>
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-full ${
              theme === 'dark' ? 'bg-[#FF6B35]' : 'bg-white bg-opacity-20'
            } flex items-center justify-center`}>
              <Bot className={`h-5 w-5 ${theme === 'dark' ? 'text-white' : 'text-[#FF6B35]'}`} />
            </div>
            <div>
              <h3 className="font-semibold">
                {language === 'hi' ? 'Vritti AI असिस्टेंट' : 'Vritti AI Assistant'}
              </h3>
              <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-white text-opacity-80'}`}>
                {language === 'hi' ? 'ऑनलाइन' : 'Online'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className={`p-2 rounded-lg ${
                theme === 'dark' ? 'hover:bg-gray-700' : 'hover:bg-white hover:bg-opacity-20'
              } transition-colors`}
            >
              {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className={`p-2 rounded-lg ${
                theme === 'dark' ? 'hover:bg-gray-700' : 'hover:bg-white hover:bg-opacity-20'
              } transition-colors`}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {!isMinimized && (
          <>
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-start gap-2 max-w-xs ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      message.sender === 'user' 
                        ? 'bg-[#FF6B35] text-white' 
                        : theme === 'dark' ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {message.sender === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                    </div>
                    <div className={`rounded-2xl p-3 ${
                      message.sender === 'user'
                        ? 'bg-[#FF6B35] text-white'
                        : theme === 'dark' ? 'bg-gray-700 text-gray-100' : 'bg-gray-100 text-gray-900'
                    }`}>
                      <p className="text-sm">{message.text}</p>
                      <p className={`text-xs mt-1 ${
                        message.sender === 'user' 
                          ? 'text-white text-opacity-70' 
                          : theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        {message.timestamp}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-start gap-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      theme === 'dark' ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'
                    }`}>
                      <Bot className="h-4 w-4" />
                    </div>
                    <div className={`rounded-2xl p-3 ${
                      theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'
                    }`}>
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            <div className="px-4 py-2">
              <div className="flex flex-wrap gap-2">
                {quickActions.map((action, index) => (
                  <button
                    key={index}
                    onClick={action.action}
                    className={`px-3 py-1 text-xs rounded-full border ${
                      theme === 'dark' 
                        ? 'border-gray-600 text-gray-300 hover:bg-gray-700' 
                        : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                    } transition-colors`}
                  >
                    {action.text}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <div className={`p-4 border-t ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={language === 'hi' ? 'अपना सवाल टाइप करें...' : 'Type your question...'}
                  className={`flex-1 px-3 py-2 rounded-lg border ${
                    theme === 'dark' 
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                      : 'bg-white border-gray-300 text-gray-900'
                  } focus:ring-2 focus:ring-[#FF6B35] outline-none`}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim()}
                  className="px-4 py-2 bg-[#FF6B35] text-white rounded-lg hover:bg-[#E55A2B] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}