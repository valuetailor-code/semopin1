import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 mt-auto">
      <div className="container mx-auto px-4 py-12 md:px-6 lg:px-8">
        
        {/* Single Row Layout for Footer Information */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 mb-8 pb-8 border-b border-gray-200">
          
          {/* Brand & Copyright */}
          <div className="flex-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-brand-blue rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg leading-none">S</span>
              </div>
              <span className="font-bold text-xl tracking-tight text-gray-900">세모핀</span>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed mb-4 max-w-sm">
              안전하고 빠른 모바일 상품권 거래, 세모핀과 함께하세요. 365일 실시간 처리 시스템을 통해 빠르고 투명하게 제공합니다.
            </p>
          </div>

          {/* Quick Links (이용안내 일렬 배치) */}
          <div className="flex-1 flex flex-wrap gap-x-8 gap-y-4 text-sm font-medium text-gray-600">
            <Link to="/guide" className="hover:text-brand-blue transition-colors">이용안내</Link>
            <Link to="/notice" className="hover:text-brand-blue transition-colors">공지사항</Link>
            <Link to="/faq" className="hover:text-brand-blue transition-colors">자주묻는질문</Link>
            <Link to="/terms" className="hover:text-brand-blue transition-colors">이용약관</Link>
            <Link to="/privacy" className="hover:text-brand-blue transition-colors font-bold">개인정보처리방침</Link>
          </div>

          {/* Customer Support */}
          <div className="flex-1 lg:text-right">
            <h3 className="text-sm font-bold text-gray-900 tracking-wide mb-2 uppercase">고객지원 센터</h3>
            <p className="text-2xl font-black text-brand-blue mb-1">1588-0000</p>
            <p className="text-xs text-gray-500">
              운영시간 : 평일 09:00 ~ 18:00 (점심 12시~13시)<br />
              휴무 : 토,일,공휴일
            </p>
          </div>
        </div>

        {/* Legal Info */}
        <div className="text-xs text-gray-400 font-light leading-relaxed flex flex-col md:flex-row justify-between items-start md:items-center">
          <div className="mb-4 md:mb-0">
            상호 : 세모핀 | 대표 : 홍길동 | 사업자등록번호 : 123-45-67890 <br className="hidden md:block" />
            통신판매업신고 : 제2026-서울강남-0000호 | 주소 : 서울특별시 강남구 테헤란로 123
          </div>
          <div>
            &copy; {new Date().getFullYear()} Semopin. All rights reserved.
          </div>
        </div>

      </div>
    </footer>
  );
}
