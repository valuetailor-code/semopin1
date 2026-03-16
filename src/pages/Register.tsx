import { GoogleLogin } from '@react-oauth/google';
import { Link } from 'react-router-dom';

export default function Register() {
  return (
    <div className="flex justify-center items-center min-h-[calc(100vh-200px)] py-12 px-4 bg-gray-50">
      <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">회원가입</h1>
          <p className="text-gray-500 text-sm">간편하게 가입하고 세모핀을 이용해보세요</p>
        </div>

        {/* Google Oauth */}
        <div className="mb-6 flex justify-center w-full">
           <GoogleLogin
            onSuccess={credentialResponse => {
              console.log('Google Register Success:', credentialResponse);
            }}
            onError={() => {
              console.log('Register Failed');
            }}
          />
        </div>

        <div className="relative mb-6 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative text-sm">
            <span className="bg-white px-4 text-gray-500">일반 회원가입</span>
          </div>
        </div>

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">이름</label>
            <input 
              type="text" 
              className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all" 
              placeholder="홍길동" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">이메일</label>
            <input 
              type="email" 
              className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all" 
              placeholder="user@example.com" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">비밀번호</label>
            <input 
              type="password" 
              className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all" 
              placeholder="8자 이상 영문, 숫자 조합" 
            />
          </div>
          <button type="button" className="w-full py-3 bg-brand-blue text-white rounded-xl font-bold hover:bg-brand-blue/90 shadow-lg shadow-brand-blue/30 transition-all mt-4">
            가입하기
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-600">
          이미 계정이 있으신가요?{' '}
          <Link to="/login" className="text-brand-blue font-bold hover:underline">
            로그인
          </Link>
        </div>
      </div>
    </div>
  );
}
