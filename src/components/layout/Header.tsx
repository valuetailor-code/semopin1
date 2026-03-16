import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, User, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductMenuOpen, setIsProductMenuOpen] = useState(false);
  const { isLoggedIn, logout, user } = useAuth();
  const location = useLocation();

  // 스크롤 시 헤더 배경 변경 효과
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 라우트 변경 시 모바일 메뉴 닫기
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsProductMenuOpen(false);
  }, [location.pathname]);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent
        ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm border-gray-100' : 'bg-white/50 backdrop-blur-sm'}`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo - Triangle with PAY cut out */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative w-10 h-10 flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-full h-full text-brand-blue drop-shadow-sm group-hover:drop-shadow-md transition-all">
                <defs>
                  <mask id="pay-mask">
                    <rect x="0" y="0" width="100" height="100" fill="white" />
                    <text 
                      x="50" y="72" 
                      fontFamily="Pretendard, sans-serif" 
                      fontWeight="900" 
                      fontSize="22" 
                      textAnchor="middle" 
                      fill="black"
                      letterSpacing="-0.5"
                    >
                      PAY
                    </text>
                  </mask>
                </defs>
                <path d="M50 5 L95 85 L5 85 Z" fill="currentColor" mask="url(#pay-mask)" />
              </svg>
            </div>
            <span className="font-bold text-xl tracking-tighter text-gray-900 group-hover:text-brand-blue transition-colors">세모핀</span>
          </Link>

          {/* Desktop Navigation GNB */}
          <nav className="hidden md:flex space-x-8 items-center">
            <Link to="/" className="text-gray-600 hover:text-brand-blue transition-colors text-sm font-medium">
              홈
            </Link>
            
            {/* 상품권 구매 Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setIsProductMenuOpen(true)}
              onMouseLeave={() => setIsProductMenuOpen(false)}
            >
              <button 
                className="flex items-center gap-1 text-gray-600 hover:text-brand-blue transition-colors text-sm font-medium py-4"
                onClick={() => setIsProductMenuOpen(!isProductMenuOpen)}
              >
                상품권 구매
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isProductMenuOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {/* Dropdown Menu - 글래스모피즘 & 부드러운 트랜지션 적용 */}
              <div 
                className={`absolute top-full left-1/2 -translate-x-1/2 w-48 bg-white/95 backdrop-blur-xl border border-gray-100 rounded-2xl shadow-lg transition-all duration-200 overflow-hidden
                  ${isProductMenuOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 translate-y-2 invisible'}`}
              >
                <div className="py-2 flex flex-col">
                  <Link to="/products?category=컬쳐랜드" className="px-5 py-2.5 text-sm text-gray-700 hover:bg-brand-blue/5 hover:text-brand-blue transition-colors">컬쳐랜드</Link>
                  <Link to="/products?category=도서문화" className="px-5 py-2.5 text-sm text-gray-700 hover:bg-brand-blue/5 hover:text-brand-blue transition-colors">도서문화</Link>
                  <Link to="/products?category=구글기프트" className="px-5 py-2.5 text-sm text-gray-700 hover:bg-brand-blue/5 hover:text-brand-blue transition-colors">구글기프트</Link>
                  <Link to="/products?category=에그머니" className="px-5 py-2.5 text-sm text-gray-700 hover:bg-brand-blue/5 hover:text-brand-blue transition-colors">에그머니</Link>
                  <Link to="/products?category=틴캐시" className="px-5 py-2.5 text-sm text-gray-700 hover:bg-brand-blue/5 hover:text-brand-blue transition-colors">틴캐시</Link>
                  <Link to="/products?category=머니카드" className="px-5 py-2.5 text-sm text-gray-700 hover:bg-brand-blue/5 hover:text-brand-blue transition-colors">머니카드</Link>
                  <div className="h-px bg-gray-100 my-1 mx-4"></div>
                  <Link to="/products?category=할인전용" className="px-5 py-2.5 text-sm font-medium text-brand-accent hover:bg-brand-accent/5 transition-colors">카드할인 상품권</Link>
                </div>
              </div>
            </div>
            
            {/* 신규: 전자책 구매 메뉴 */}
            <Link to="/ebooks" className="text-gray-600 hover:text-brand-blue transition-colors text-sm font-medium relative group">
              전자책 구매
              <span className="absolute -top-1.5 -right-3 w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span>
            </Link>

            {/* Removed 고객센터 per user request */}
          </nav>

          {/* Right side actions (Login / Register or Profile / Logout) */}
          <div className="hidden md:flex items-center space-x-4">
            {isLoggedIn ? (
              <>
                <div className="flex items-center gap-2 text-sm font-medium text-gray-700 bg-gray-50 px-3 py-1.5 rounded-full">
                  <User className="w-4 h-4 text-brand-blue" />
                  <span>{user?.name || '사용자'}</span>
                </div>
                <button 
                  onClick={logout}
                  className="p-2 text-gray-500 hover:text-red-500 transition-colors"
                  title="로그아웃"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                  로그인
                </Link>
                <Link to="/register" className="text-sm font-medium bg-gray-900 text-white px-5 py-2.5 rounded-full hover:bg-gray-800 transition-colors shadow-sm hover:shadow">
                  회원가입
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button 
            className="md:hidden p-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div 
        className={`md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-xl overflow-hidden transition-all duration-300 ease-in-out
          ${isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className="px-4 py-6 flex flex-col space-y-4">
          <Link to="/" className="text-base font-medium text-gray-800 p-2 hover:bg-gray-50 rounded-lg">Home</Link>
          <div className="pl-4 border-l-2 border-brand-blue/20 flex flex-col space-y-2">
            <span className="text-sm font-semibold text-gray-400 mb-1">상품권 카테고리</span>
            <Link to="/products" className="text-sm text-gray-600 py-1">전체 상품권</Link>
            <Link to="/products?category=할인전용" className="text-sm text-brand-accent font-medium py-1">할인 특가 상품권</Link>
          </div>
          <Link to="/ebooks" className="text-base font-medium text-brand-blue p-2 hover:bg-blue-50 rounded-lg flex items-center justify-between">
            전자책 구매 <span className="text-[10px] font-bold bg-brand-blue text-white px-2 py-0.5 rounded-full">NEW</span>
          </Link>
          {/* Removed 고객센터 from mobile per user request */}
          
          <div className="pt-4 mt-2 border-t border-gray-100 flex gap-4">
            {isLoggedIn ? (
              <button 
                onClick={logout}
                className="flex-1 text-center py-3 bg-red-50 text-red-600 rounded-xl text-sm font-medium border border-red-100"
              >
                로그아웃
              </button>
            ) : (
              <>
                <Link to="/login" className="flex-1 text-center py-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-700">로그인</Link>
                <Link to="/register" className="flex-1 text-center py-3 bg-brand-blue text-white rounded-xl text-sm font-medium shadow-md shadow-brand-blue/20">회원가입</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
