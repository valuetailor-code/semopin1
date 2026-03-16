import { motion, type Variants } from 'framer-motion';
import { ArrowRight, CreditCard, Smartphone, CheckCircle2, Ticket, ThumbsUp, ChevronRight, Zap, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useChat } from '../context/ChatContext';

// Animation variants
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const { openChat } = useChat();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="overflow-hidden">
      
      {/* 1. Hero Banner with Spline 3D */}
      <section className="relative w-full min-h-[700px] flex items-center bg-gray-900 overflow-hidden pt-20">
        {/* Background Gradients */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-brand-blue to-gray-900 opacity-90"></div>
        <div className="absolute top-1/4 -left-1/4 w-[800px] h-[800px] bg-brand-accent/20 rounded-full blur-[120px]"></div>

          {/* Hero Content Stacking (Model on Top, Text Below) */}
          <div className="flex flex-col items-center justify-center w-full max-w-5xl mx-auto h-full"> 
            
            {/* Top: Spline 3D Model */}
            <div className="relative w-full h-[350px] md:h-[500px] z-10 mb-4 md:mb-8 pointer-events-auto flex items-center justify-center">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="w-full h-full flex items-center justify-center relative overflow-hidden"
                style={{
                  // CSS 마스크를 사용하여 사각 테두리 없이 배경과 자연스럽게(Fade) 스며들도록 처리
                  maskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 45%, rgba(0,0,0,0) 75%)',
                  WebkitMaskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 45%, rgba(0,0,0,0) 75%)',
                }}
              >
                {/* 부모보다 더 크게 잡아서 내부 오브젝트는 작게 보이게 하고 워터마크는 밖으로 밀어냄 */}
                <div className="absolute inset-[-120px] w-[calc(100%+240px)] h-[calc(100%+240px)]">
                  <iframe 
                    src="https://my.spline.design/globaltransactions-q0GHlL5WckN31VZNgBM6gV6q/" 
                    frameBorder="0" 
                    width="100%" 
                    height="100%"
                    className="bg-transparent"
                    style={{ mixBlendMode: 'screen' }}
                  ></iframe>
                </div>
              </motion.div>
            </div>

            {/* Bottom: Text Content */}
            <div className="text-center z-20 w-full pb-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium mb-6"
              >
                <span className="flex w-2 h-2 rounded-full bg-brand-accent animate-pulse"></span>
                365일 실시간 글로벌 거래 시스템
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white mb-6 leading-tight drop-shadow-lg"
              >
                모바일상품권 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-brand-accent mx-3">간편구매</span> <br className="hidden sm:block" />
                세모핀에서 안전하게!
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="text-base md:text-lg lg:text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed"
              >
                카드결제, 휴대폰 결제로 빠르고 간편하게 상품권을 구매하세요. <br className="hidden md:block"/>
                글로벌 수준의 보안과 최저가 수수료 보장!
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.9 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
              >
                <Link to="/products" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-brand-accent text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-green-500 transition-all shadow-lg shadow-brand-accent/30 hover:-translate-y-1">
                  즉시 구매하기
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </div>
          </div>
      </section>

      {/* 2. Process Guide */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">어떻게 이용하나요?</h2>
            <p className="text-gray-500 text-lg">단 4단계로 끝나는 간편하고 빠른 구매 절차</p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto relative cursor-default"
          >
            {/* Connection Lines (Desktop only) */}
            <div className="hidden md:block absolute top-[45px] left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-gray-100 via-brand-blue/30 to-gray-100 -z-10"></div>

            {[
              { icon: <CheckCircle2 className="w-8 h-8"/>, title: "1. 회원가입", desc: "구글 계정으로 단 3초만에 간편 가입" },
              { icon: <Ticket className="w-8 h-8"/>, title: "2. 상품 권종 선택", desc: "원하는 브랜드와 권종을 선택" },
              { icon: <CreditCard className="w-8 h-8"/>, title: "3. 결제 진행", desc: "신용카드 또는 휴대폰으로 결제" },
              { icon: <Smartphone className="w-8 h-8"/>, title: "4. 핀번호 즉시확인", desc: "결제 완료 후 즉시 핀번호 전송" }
            ].map((step, idx) => (
              <motion.div key={idx} variants={fadeInUp} className="flex flex-col items-center text-center group">
                <div className="w-24 h-24 rounded-2xl bg-white border border-gray-100 shadow-md flex items-center justify-center text-brand-blue mb-6 group-hover:scale-110 group-hover:shadow-lg group-hover:-translate-y-2 group-hover:border-brand-blue/30 transition-all duration-300 relative">
                  {step.icon}
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-brand-accent text-white font-bold rounded-full flex items-center justify-center shadow-sm">
                    {idx + 1}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 3. Main Product Grid */}
      <section className="py-16 bg-gray-50 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white rounded-full translate-x-1/2 -translate-y-1/2 blur-[80px] opacity-60"></div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="flex flex-col md:flex-row justify-between items-end mb-12"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">인기 상품권 보기</h2>
              <p className="text-gray-500 text-lg">가장 많이 찾는 컬쳐랜드, 모바일상품권 모음</p>
            </div>
            <Link to="/products" className="hidden md:flex items-center gap-1 text-brand-blue font-bold hover:gap-2 transition-all">
              전체보기 <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Product Grid */}
          <motion.div 
            variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6"
          >
            {[
              { name: "컬쳐랜드", color: "from-blue-600 to-blue-800", icon: "💎" },
              { name: "해피머니", color: "from-orange-500 to-red-500", icon: "💌" },
              { name: "구글기프트", color: "from-gray-800 to-black", icon: "💳" },
              { name: "도서문화", color: "from-green-500 to-emerald-700", icon: "📚" },
              { name: "틴캐시", color: "from-pink-500 to-rose-600", icon: "✨" },
              { name: "넥슨카드", color: "from-indigo-600 to-purple-800", icon: "🎮" },
              { name: "에그머니", color: "from-yellow-400 to-orange-500", icon: "🥚" },
              { name: "퍼니카드", color: "from-cyan-500 to-blue-600", icon: "🎯" },
              { name: "문화상품권", color: "from-teal-500 to-green-600", icon: "🎫" },
              { name: "스마트문상", color: "from-violet-500 to-fuchsia-600", icon: "📱" }
            ].map((prod, idx) => (
              <motion.div key={idx} variants={fadeInUp}>
                <Link to={`/products?category=${prod.name}`} className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 aspect-[4/3] sm:aspect-square cursor-pointer block">
                  {/* Product Card Base width Background Icon */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${prod.color} border border-white/10 p-5 flex flex-col items-start justify-start text-white`}>
                    <h3 className="text-xl font-bold drop-shadow-md relative z-10">{prod.name}</h3>
                    <div className="absolute -bottom-4 -right-2 text-7xl opacity-30 transform group-hover:scale-125 group-hover:-rotate-12 transition-transform duration-700">{prod.icon}</div>
                  </div>
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                    <span className="bg-white text-gray-900 px-5 py-2.5 rounded-full font-bold shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 text-sm">
                      구매하기
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. Divider Section */}
      <section className="py-8 bg-white flex justify-center items-center">
        <div className="w-full max-w-4xl flex items-center gap-6 px-4">
          <div className="h-px bg-gray-200 flex-1"></div>
          <div className="w-16 h-16 bg-blue-50 text-brand-blue rounded-full flex items-center justify-center shadow-inner">
            <ThumbsUp className="w-8 h-8" />
          </div>
          <div className="h-px bg-gray-200 flex-1"></div>
        </div>
      </section>

      {/* 5. Discount Product Grid */}
      <section className="py-16 bg-white relative">
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-500 text-sm font-bold mb-4">
              <Zap className="w-4 h-4 fill-current" />
              특별 할인전
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">신용카드 2% 할인 구매</h2>
            <p className="text-gray-500 text-lg">주력 상품권을 지금 바로 저렴하게 만나보세요</p>
          </motion.div>

          <motion.div 
            variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-6xl mx-auto"
          >
            {[
              { name: "구글할인", param: "구글기프트", color: "from-gray-800 to-black", icon: "💳", tag: "2% 즉시할인" },
              { name: "컬쳐랜드할인", param: "컬쳐랜드", color: "from-blue-600 to-blue-800", icon: "💎", tag: "2% 즉시할인" },
              { name: "해피머니할인", param: "해피머니", color: "from-orange-500 to-red-500", icon: "💌", tag: "2% 즉시할인" },
              { name: "요기요할인", param: "할인전용", color: "from-rose-500 to-pink-600", icon: "🛵", tag: "2% 즉시할인" }
            ].map((prod, idx) => (
              <motion.div key={idx} variants={fadeInUp}>
                <Link to={`/products?category=${prod.param}`} className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 aspect-[4/3] sm:aspect-square cursor-pointer block">
                  {/* Product Card Base with Background Icon */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${prod.color} border border-white/10 p-5 flex flex-col items-start justify-start text-white`}>
                    <div className="flex flex-col items-start z-10 w-full mb-1">
                      <h3 className="text-xl font-bold drop-shadow-md mb-1">{prod.name}</h3>
                      <span className="bg-brand-accent text-white text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full w-auto">
                        {prod.tag}
                      </span>
                    </div>
                    <div className="absolute -bottom-4 -right-2 text-7xl opacity-30 transform group-hover:scale-125 group-hover:-rotate-12 transition-transform duration-700">{prod.icon}</div>
                  </div>
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                    <span className="bg-white text-gray-900 px-5 py-2.5 rounded-full font-bold shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 text-sm">
                      구매하기
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 6. 모바일상품권 추가구매 안내 */}
      <section className="py-16 bg-gray-50 border-t border-gray-100">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-8"
          >
            <div className="w-24 h-24 shrink-0 bg-brand-blue/10 rounded-full flex items-center justify-center text-brand-blue">
              <ShoppingBag className="w-12 h-12" />
            </div>
            <div className="text-center md:text-left flex-1">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">모바일상품권 추가구매가 필요하신가요?</h3>
              <p className="text-gray-500 mb-6 leading-relaxed text-sm md:text-base">
                세모핀에서는 고객님의 한도 내에서 안전하게 추가 상품권 구매가 가능합니다. <br className="hidden md:block"/>
                신용카드, 휴대폰 결제 등 다양한 결제 수단을 통해 365일 24시간 언제나 빠르고 간편하게 이용하세요.
              </p>
              <button
                onClick={openChat}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white font-bold rounded-xl hover:bg-gray-800 transition-colors"
              >
                상품권 추가구매 바로가기 <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 7. 쇼핑몰 이용안내 (참고사이트 동일 아코디언형 구성) */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="text-center mb-10"
          >
            <h2 className="text-3xl font-black text-gray-800 tracking-tight">쇼핑몰 이용안내</h2>
          </motion.div>

          {/* FAQ Accordion UI - Vertical Single Column */}
          <div className="flex flex-col gap-[2px] max-w-4xl mx-auto">
            
            {[
              { id: 1, q: "상품권 카드결제 및 휴대폰결제 한도 좀 알려주세요.", a: (
                <>
                  안녕하세요 고객님!<br />
                  당사 서비스는 결제 완료 후 핀번호가 본인인증된 휴대폰번호로 자동 발송되는 편리한 시스템입니다.<br /><br />
                  <span className="font-bold">★ 모든 신용카드 종류 결제 가능 !</span><br />
                  1. 신용카드 구매한도는 개인카드당 <span className="font-bold">월 100만원</span> 한도내에서 구매 가능합니다.<br />
                  단, 카드사별 <span className="font-bold">1회 구매한도, 1일 구매한도</span>의 제한을 두는 카드가 있으니 잘 모르시는분들은 금액을 낮춰서 결제하시거나 카드사에 확인하시면 됩니다.<br />
                  2. 매월 1일 자정 이후 한도초기화 됩니다.<br />
                  3. 휴대폰결제 한도는 <span className="font-bold">결제시 확인 가능합니다.</span> <span className="text-red-500 font-bold">한도 변경시 별도 안내 드리겠습니다.</span><br />
                  4. 기타 결제 실패나 쇼핑몰 이용에 관한 궁금한 사항 있으신분은 <span className="font-bold">1811-1061</span>로 연락주시면 자세한 정보 안내드립니다.<br /><br />
                  감사합니다.
                </>
              )},
              { id: 2, q: "상품권 구매 후 발송 및 취소관련 궁금해요.", a: (
                <>
                  [상품권 발송 안내]<br />
                  - 결제 완료 즉시 기재하신 휴대폰 번호로 핀번호가 자동 발송됩니다.<br />
                  - 통신사 사정에 따라 1~3분 정도 지연될 수 있습니다.<br /><br />
                  [취소/환불 안내]<br />
                  - 전송된 핀번호가 노출되기 전에는 100% 결제 취소가 가능합니다.<br />
                  - 단, 모바일상품권 특성상 핀번호가 확인되었거나 이미 사용된 경우엔 절대로 환불이 불가능하오니 이 점 반드시 유의 바랍니다.
                </>
              )},
              { id: 3, q: "사고 예방을 위한 주의사항이 궁금해요.", a: (
                <>
                  <span className="text-red-500 font-bold">최근 중고거래 사기, 메신저 피싱 수법이 다양해지고 있습니다.</span><br /><br />
                  - 대출 명목, 혹은 지인을 사칭하여 핀번호를 요구하는 경우 100% 사기입니다.<br />
                  - 타인에게 핀번호를 알려주어 발생한 피해금액은 당사에서 책임지지 않으니 절대 핀번호를 타인에게 전송하지 마세요.<br />
                  - 타인 명의 도용을 통한 불법 결제 적발 시 형사고발 조치됩니다.
                </>
              )},
              { id: 4, q: "핀번호가 수신되지 않아요. 어떻게 해야 하나요?", a: (
                <>
                  1. 휴대폰 스팸 문자함 혹은 차단 메시지함을 확인해 주세요. (1599-0000 번호 차단 여부 등)<br />
                  2. 통신사 사정에 따라 일시적으로 수신이 지연될 수 있습니다. 1~3분만 더 기다려 주세요.<br />
                  3. 입력하신 휴대폰 번호가 맞는지 [마이페이지 - 결제내역]에서 확인해 주세요.<br />
                  4. 그래도 수신되지 않는다면 고객센터(1811-1061)로 문의바랍니다.
                </>
              )},
              { id: 5, q: "회원탈퇴 및 회원정보 수정에 대해 궁금해요.", a: (
                <>
                  - 회원정보 수정은 로그인 후 우측 상단의 [마이페이지] &gt; [정보수정] 메뉴에서 변경 가능합니다.<br />
                  - 휴대폰 번호 변경은 본인인증 절차를 거친 후 갱신됩니다.<br />
                  - 회원 탈퇴 역시 마이페이지 화면 하단에서 신청하실 수 있으며 탈퇴 시 보유 중인 구매 내역 조회는 불가합니다.
                </>
              )},
              { id: 6, q: "구글기프트코드 입력 오류 및 해결 방법 알려주세요.", a: (
                <>
                  구글 정책 변경으로 인해 "코드를 등록하려면 세부정보가 필요합니다" 등 오류가 발생할 수 있습니다.<br /><br />
                  1. VPN 사용자제: 해외 IP로 접속했거나 해외 계정인 경우 등록이 제한됩니다.<br />
                  2. 구글 플레이 스토어 캐시 삭제 후 재시도<br />
                  3. 코드 입력 시 영문 O와 숫자 0, 영문 I와 숫자 1 등이 헷갈리지 않게 정확히 기입했는지 확인해 주세요.<br />
                  4. 반복 오류 발생 시 구글 고객센터로 문의하셔야 정확한 원인을 안내받으실 수 있습니다.
                </>
              )}
            ].map((faq) => (
              <div key={faq.id}>
                <button
                  onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                  className={`w-full text-left px-5 py-5 font-bold transition-all flex items-center justify-between
                    ${openFaq === faq.id ? 'bg-[#4092ee] text-white' : 'bg-[#4092ee] text-white/90 hover:bg-[#327de0]'}
                  `}
                >
                  {faq.q}
                  <ChevronRight className={`w-5 h-5 transition-transform duration-300 ${openFaq === faq.id ? 'rotate-90' : ''}`} />
                </button>
                {openFaq === faq.id && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    className="p-8 bg-white border-x border-b border-gray-100 text-[#333333] text-[16px] leading-relaxed overflow-hidden"
                  >
                    {faq.a}
                  </motion.div>
                )}
              </div>
            ))}
            
          </div>
        </div>
      </section>
      
    </div>
  );
}
