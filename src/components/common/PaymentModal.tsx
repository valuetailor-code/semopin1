import { motion, AnimatePresence } from 'framer-motion';
import { X, CreditCard, ChevronRight, Info } from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
  price: number;
}

export default function PaymentModal({ isOpen, onClose, productName, price }: PaymentModalProps) {
  const fee = Math.floor(price * 0.07);
  const total = price + fee;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          ></motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }} 
            animate={{ opacity: 1, scale: 1, y: 0 }} 
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden z-10 border border-gray-100"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-gray-50/50">
              <h3 className="text-xl font-bold text-gray-900">결제하기</h3>
              <button 
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 text-gray-500 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="mb-8">
                <div className="inline-block px-3 py-1 bg-brand-accent/10 text-brand-accent text-xs font-bold rounded-full mb-3">
                  선택한 상품
                </div>
                <h4 className="text-2xl font-bold text-gray-900 mb-1">{productName}</h4>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-500">상품 금액</span>
                  <span className="font-medium text-gray-900">{price.toLocaleString()}원</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-500">수수료 (7%)</span>
                  <span className="text-red-500 font-medium">+{fee.toLocaleString()}원</span>
                </div>
                <div className="h-px bg-gray-100 my-2"></div>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-gray-900">총 결제 금액</span>
                  <span className="text-2xl font-black text-brand-blue">
                    {total.toLocaleString()}<span className="text-lg">원</span>
                  </span>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-xl flex gap-3 mb-8 border border-blue-100">
                <Info className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                <p className="text-xs text-blue-900/80 leading-relaxed">
                  본인 명의의 휴대폰 또는 신용카드로만 결제가 가능합니다. 타인 명의 결제 시 이용이 제한될 수 있습니다.
                </p>
              </div>

              <button 
                onClick={() => {
                  alert("결제가 성공적으로 요청되었습니다.");
                  onClose();
                }}
                className="w-full py-4 bg-brand-blue text-white rounded-xl font-bold text-lg hover:bg-brand-blue/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-brand-blue/30"
              >
                <CreditCard className="w-5 h-5" />
                안전하게 결제하기
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
