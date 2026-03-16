import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, CheckCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import PaymentModal from '../components/common/PaymentModal';
import { useAuth } from '../context/AuthContext';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

export default function Ebooks() {
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [selectedProduct, setSelectedProduct] = useState<{name: string, price: number} | null>(null);

  const handleProductSelect = (name: string, price: number) => {
    if (!isLoggedIn) {
      alert("결제는 로그인 완료 후 가능합니다.");
      navigate('/login');
      return;
    }
    setSelectedProduct({ name, price });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const ebooks = [
    { id: 1, title: "전자책 1", price: "150,000", badge: "신규" },
    { id: 2, title: "전자책 2", price: "450,000", badge: "베스트" },
    { id: 3, title: "전자책 3", price: "950,000", badge: "단독" },
    { id: 4, title: "전자책 4", price: "1,450,000", badge: "인기" },
    { id: 5, title: "전자책 5", price: "1,850,000" },
    { id: 6, title: "전자책 6", price: "2,150,000", badge: "한정판매" },
    { id: 7, title: "전자책 7", price: "2,550,000" },
    { id: 8, title: "전자책 8", price: "2,950,000" },
    { id: 9, title: "전자책 9", price: "3,550,000", badge: "프리미엄" },
    { id: 10, title: "전자책 10", price: "3,950,000" },
    { id: 11, title: "전자책 11", price: "4,250,000" },
    { id: 12, title: "전자책 12", price: "4,950,000", badge: "VVIP" }
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      
      {/* Page Header */}
      <div className="bg-brand-blue pt-12 pb-20 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-accent/20 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
        <div className="container mx-auto relative z-10 text-center text-white">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-sm font-medium mb-4">
            <CheckCircle2 className="w-4 h-4" /> 검증된 지식 콘텐츠
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-4 drop-shadow-md">프리미엄 전자책 스토어</h1>
          <p className="text-blue-100 text-lg md:text-xl font-light max-w-2xl mx-auto">
            당신의 성장을 도울 최고의 인사이트. <br className="hidden md:block"/>
            세모핀에서만 만날 수 있는 가치 있는 전자책을 지금 바로 구매하세요.
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="container mx-auto px-4 -mt-10 relative z-20">
        
        {/* Books Grid */}
        <motion.div 
          variants={staggerContainer} 
          initial="hidden" 
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {ebooks.map((book) => (
            <motion.div key={book.id} variants={fadeInUp} 
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-2xl hover:-translate-y-2 hover:border-brand-blue/30 border border-gray-100 transition-all duration-300 group flex flex-col h-full cursor-pointer" 
              onClick={() => handleProductSelect(`프리미엄 ${book.title}`, parseInt(book.price.replace(/,/g, '')))}
            >
              
              {/* Card Header */}
              <div className="flex justify-between items-start mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-50 to-brand-blue/10 rounded-xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform shadow-inner border border-blue-100">
                  📖
                </div>
                {book.badge && (
                  <span className={`px-2.5 py-1 text-xs font-bold rounded-full 
                    ${book.badge === 'VVIP' || book.badge === '프리미엄' ? 'bg-purple-100 text-purple-700' : 
                      book.badge === '신규' ? 'bg-green-100 text-green-700' : 'bg-brand-accent/10 text-brand-accent'}
                  `}>
                    {book.badge}
                  </span>
                )}
              </div>

              {/* Title & Desc */}
              <h2 className="text-xl font-bold text-gray-900 mb-2">프리미엄 {book.title}</h2>
              <p className="text-gray-500 text-sm mb-6 flex-grow">
                성장을 위한 최고의 비법이 담긴 <br/> 핵심 실무 가이드 라인입니다.
              </p>

              {/* Price & Buy Button */}
              <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <span className="text-2xl font-black text-brand-blue">{book.price}</span>
                  <span className="text-sm text-gray-500 ml-1">원</span>
                </div>
                <button 
                  className="w-10 h-10 bg-gray-50 text-gray-600 rounded-full flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-colors shadow-sm self-end shrink-0"
                >
                  <ShoppingCart className="w-5 h-5" />
                </button>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>

      {selectedProduct && (
        <PaymentModal
          isOpen={!!selectedProduct}
          onClose={() => setSelectedProduct(null)}
          productName={selectedProduct.name}
          price={selectedProduct.price}
        />
      )}
    </div>
  );
}
