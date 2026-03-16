import { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useChat } from '../../context/ChatContext';

export default function FloatingChat() {
  const { isOpen, toggleChat } = useChat();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50 flex items-end justify-end flex-col group">
        
        {/* Tooltip (항상 말풍선 모양) */}
        <AnimatePresence>
          {!isOpen && (
            <motion.div 
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-brand-blue text-white text-sm font-medium px-4 py-2 rounded-2xl rounded-br-none shadow-lg mb-3 shadow-brand-blue/20 whitespace-nowrap"
            >
              실시간 상담하기 👋
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Button */}
        <button
          onClick={toggleChat}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className={`relative w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl
            ${isOpen 
              ? 'bg-white text-gray-800 rotate-90 scale-90' 
              : 'bg-brand-blue text-white hover:scale-110 hover:shadow-brand-blue/30'
            }
          `}
          aria-label="채팅 상담 열기"
        >
          {isOpen ? (
            <X className="w-6 h-6 transition-transform -rotate-90" />
          ) : (
            <MessageCircle className="w-7 h-7" />
          )}
          
          {/* Pulse effect when closed */}
          {!isOpen && !isHovered && (
            <span className="absolute inset-0 rounded-full bg-brand-blue animate-ping opacity-20 duration-1000"></span>
          )}
        </button>
      </div>

      {/* Chat Popup Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95, transition: { duration: 0.2 } }}
            className="fixed bottom-24 right-6 w-[340px] h-[500px] bg-white rounded-2xl shadow-2xl z-40 border border-gray-100 flex flex-col overflow-hidden"
          >
            {/* Chat Header */}
            <div className="bg-brand-blue px-5 py-4 text-white flex gap-3 items-center">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-base leading-tight">세모핀 고객센터</h3>
                <p className="text-white/70 text-xs mt-0.5">보통 3분 내에 응답합니다</p>
              </div>
            </div>

            {/* Chat Body (Scrollable) */}
            <div className="flex-1 bg-gray-50 p-4 space-y-4 overflow-y-auto hidden-scrollbar">
              <div className="text-center text-xs text-gray-400 mt-2 mb-4">오늘</div>
              
              {/* Agent Message */}
              <div className="flex items-start gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                  <span className="text-brand-blue font-bold text-xs">S</span>
                </div>
                <div className="bg-white px-4 py-2.5 rounded-2xl rounded-tl-none text-sm text-gray-700 shadow-sm border border-gray-100 max-w-[85%]">
                  안녕하세요! 무엇을 도와드릴까요? 궁금한 점이 있으시다면 언제든 편하게 물어보세요.
                </div>
              </div>
            </div>

            {/* Chat Input */}
            <div className="p-3 bg-white border-t border-gray-100">
              <div className="relative flex items-center bg-gray-50 rounded-full border border-gray-200 overflow-hidden px-1">
                <input 
                  type="text" 
                  placeholder="메시지를 입력하세요..." 
                  className="w-full bg-transparent border-none text-sm py-3 px-4 focus:outline-none text-gray-700 placeholder:text-gray-400"
                />
                <button className="w-8 h-8 rounded-full bg-brand-blue text-white flex items-center justify-center shrink-0 mr-1 disabled:opacity-50">
                  <Send className="w-4 h-4 ml-0.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
