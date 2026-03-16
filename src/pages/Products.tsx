import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { CheckCircle2, Ticket } from 'lucide-react';
import { useState, useEffect } from 'react';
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

export default function Products() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const [activeCategory, setActiveCategory] = useState("컬쳐랜드");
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
    const searchParams = new URLSearchParams(location.search);
    const categoryQuery = searchParams.get('category');
    if (categoryQuery) {
      setActiveCategory(categoryQuery);
    }
  }, [location]);

  const categories = ["전체", "컬쳐랜드", "해피머니", "도서문화", "구글기프트", "에그머니", "틴캐시", "머니카드", "할인전용"];
  const amounts = [10000, 30000, 50000, 100000];

  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      {/* Page Header */}
      <div className="bg-brand-blue pt-12 pb-20 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-accent/20 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
        <div className="container mx-auto relative z-10 text-center text-white">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-sm font-medium mb-4">
            <CheckCircle2 className="w-4 h-4" /> 365일 실시간 자동발송
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-4 drop-shadow-md">상품권 구매</h1>
          <p className="text-blue-100 text-lg md:text-xl font-light max-w-2xl mx-auto">
            원하시는 상품권과 권종을 선택해주세요. <br className="hidden md:block"/>
            신용카드 및 휴대폰결제로 안전하고 빠르게 구매하실 수 있습니다.
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="container mx-auto px-4 -mt-10 relative z-20">
        
        {/* Category Selector */}
        <div className="bg-white rounded-2xl p-4 shadow-md border border-gray-100 mb-8 flex gap-2 overflow-x-auto hidden-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? "bg-brand-blue text-white shadow-md shadow-brand-blue/20"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <motion.div 
          variants={staggerContainer} 
          initial="hidden" 
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {amounts.map((amount, idx) => {
             const displayCategory = activeCategory === "전체" ? "특별기획" : activeCategory;
             const amountText = (amount / 10000) + "만원권";
             
             return (
              <motion.div key={idx} variants={fadeInUp} 
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-2xl hover:-translate-y-2 hover:border-brand-blue/30 border border-gray-100 transition-all duration-300 group flex flex-col h-full cursor-pointer"
                onClick={() => handleProductSelect(`${displayCategory} ${amountText}`, amount)}
              >
                
                {/* Card Header */}
                <div className="flex justify-between items-start mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-50 to-brand-blue/10 rounded-xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform shadow-inner border border-blue-100">
                    💳
                  </div>
                  <span className={`px-2.5 py-1 text-xs font-bold rounded-full bg-brand-accent/10 text-brand-accent`}>
                    인기 상품
                  </span>
                </div>

                {/* Title & Desc */}
                <h2 className="text-xl font-bold text-gray-900 mb-2">{displayCategory} {amountText}</h2>
                <p className="text-gray-500 text-sm mb-6 flex-grow">
                  결제 완료 즉시 핀번호가 <br/> 실시간으로 발송됩니다.
                </p>

                {/* Price & Buy Button */}
                <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-black text-brand-blue">{amount.toLocaleString()}</span>
                    <span className="text-sm text-gray-500 ml-1">원</span>
                  </div>
                  <button className="w-10 h-10 bg-gray-50 text-gray-600 rounded-full flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-colors shadow-sm self-end shrink-0">
                    <Ticket className="w-5 h-5" />
                  </button>
                </div>

              </motion.div>
             )
          })}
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
