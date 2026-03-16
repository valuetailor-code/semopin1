import { GoogleLogin } from '@react-oauth/google';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login({ name: '홍길동', email: 'hong@example.com' });
    navigate('/');
  };

  return (
    <div className="flex justify-center items-center min-h-[calc(100vh-200px)] py-12 px-4 bg-gray-50">
      <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-brand-blue rounded-xl mx-auto flex items-center justify-center mb-4">
            <span className="text-white font-bold text-2xl leading-none">S</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">로그인</h1>
          <p className="text-gray-500 text-sm mt-2">세모핀에 오신 것을 환영합니다</p>
        </div>

        {/* Google Login Button */}
        <div className="mb-6 flex justify-center">
          <GoogleLogin
            onSuccess={credentialResponse => {
              console.log('Google Login Success:', credentialResponse);
              login({ name: '구글 사용자', email: 'google@example.com' });
              navigate('/');
            }}
            onError={() => {
              console.log('Login Failed');
            }}
            useOneTap
          />
        </div>

        <div className="relative mb-6 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative text-sm">
            <span className="bg-white px-4 text-gray-500">또는 이메일로 로그인</span>
          </div>
        </div>

        <form className="space-y-4" onSubmit={handleLogin}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">이메일</label>
            <input 
              type="email" 
              className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all" 
              placeholder="user@example.com" 
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">비밀번호</label>
            <input 
              type="password" 
              className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all" 
              placeholder="••••••••" 
              required
            />
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="rounded text-brand-blue w-4 h-4 border-gray-300" />
              <span className="text-gray-600">로그인 유지</span>
            </label>
            <a href="#" className="text-brand-blue hover:underline">비밀번호 찾기</a>
          </div>
          <button type="submit" className="w-full py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-colors mt-2 shadow-md">
            로그인
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-600">
          계정이 없으신가요?{' '}
          <Link to="/register" className="text-brand-blue font-bold hover:underline">
            회원가입
          </Link>
        </div>
      </div>
    </div>
  );
}
