import { Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import FloatingChat from './components/common/FloatingChat'

// Lazy load pages for performance
const Home = lazy(() => import('./pages/Home'))
const Products = lazy(() => import('./pages/Products'))
const Login = lazy(() => import('./pages/Login'))
const Register = lazy(() => import('./pages/Register'))
const Ebooks = lazy(() => import('./pages/Ebooks'))

import { ChatProvider } from './context/ChatContext'
import { AuthProvider } from './context/AuthContext'

function App() {
  return (
    <AuthProvider>
      <ChatProvider>
        <div className="flex flex-col min-h-screen font-sans">
          <Header />
          {/* 
            메인 콘텐츠 영역
            Header가 fixed로 되어 있어 pt-16 (약 64px)을 부여하여 
            컨텐츠가 헤더에 가려지지 않게 처리함 
          */}
          <main className="flex-grow pt-16">
            <Suspense fallback={<div className="flex justify-center items-center h-64 text-gray-500">로딩중...</div>}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/ebooks" element={<Ebooks />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
          <FloatingChat />
        </div>
      </ChatProvider>
    </AuthProvider>
  )
}

export default App
