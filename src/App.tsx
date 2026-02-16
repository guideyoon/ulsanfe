import { useState, useEffect, useMemo } from 'react';
import { Search, Loader2, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getFestivals } from './api';
import type { Festival } from './types';
import { FestivalCard } from './components/FestivalCard';
import { FestivalModal } from './components/FestivalModal';

const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-xl border-b border-gray-100">
    <div className="max-w-5xl mx-auto px-6">
      <div className="flex justify-between h-16 items-center">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-[#3182F6] rounded-md flex items-center justify-center">
            <span className="text-white font-bold text-[10px]">US</span>
          </div>
          <span className="text-lg font-bold tracking-tight text-[#191F28]">
            울산축제
          </span>
        </div>
        <div className="hidden md:flex space-x-8 text-[15px] font-semibold text-[#4E5968]">
          <a href="#" className="text-[#3182F6]">홈</a>
          <a href="#festivals" className="hover:text-[#191F28] transition-colors">축제</a>
          <a href="#" className="hover:text-[#191F28] transition-colors">명소</a>
        </div>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <div className="relative pt-32 pb-20 bg-white overflow-hidden">
    <div className="max-w-5xl mx-auto px-6 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="inline-block px-3 py-1 bg-[#F2F4F6] rounded-md text-[13px] font-bold text-[#3182F6] mb-6"
      >
        Ulsan Festival Guide
      </motion.div>
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-[40px] md:text-[56px] font-bold mb-6 tracking-tight leading-[1.2] text-[#191F28]"
      >
        울산의 모든 축제를<br/>
        한눈에 확인하세요
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-[17px] md:text-[20px] text-[#4E5968] mb-10 font-medium max-w-2xl leading-relaxed"
      >
        공공데이터를 기반으로 실시간으로 업데이트되는<br/>
        울산광역시의 다채로운 문화 소식을 전해드립니다.
      </motion.p>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <a href="#festivals" className="inline-flex items-center justify-center px-6 py-3.5 bg-[#3182F6] text-white rounded-xl font-bold text-[16px] hover:bg-[#1b64da] transition-all shadow-sm">
          축제 보러가기
        </a>
      </motion.div>
    </div>
    
    {/* 토스 스타일의 깔끔한 배경 요소 */}
    <div className="absolute right-[-10%] top-[10%] w-[500px] h-[500px] bg-[#F2F4F6] rounded-full blur-[100px] opacity-50 z-0" />
    <div className="absolute left-[-5%] bottom-0 w-[300px] h-[300px] bg-[#E8F3FF] rounded-full blur-[80px] opacity-50 z-0" />
  </div>
);

function App() {
  const [festivals, setFestivals] = useState<Festival[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFestival, setSelectedFestival] = useState<Festival | null>(null);

  const fetchFestivals = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getFestivals(1, 100);
      setFestivals(data.festivals);
    } catch (err) {
      setError('데이터를 불러오는 중 오류가 발생했습니다.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFestivals();
  }, []);

  const filteredFestivals = useMemo(() => {
    return festivals.filter(f => 
      f.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.intr.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.dvsn1Nm.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [festivals, searchTerm]);

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-100 selection:text-blue-900">
      <Navbar />
      <Hero />
      
      <main id="festivals" className="max-w-5xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div>
            <h2 className="text-[28px] font-bold text-[#191F28] mb-2 tracking-tight">전체 축제</h2>
            <p className="text-[#4E5968] font-medium text-[15px]">울산의 즐거운 소식 {filteredFestivals.length}개를 찾았습니다.</p>
          </div>
          
          <div className="relative group w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8B95A1] w-4 h-4" />
            <input 
              type="text" 
              placeholder="검색어를 입력하세요"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-5 py-3 bg-[#F2F4F6] border-none rounded-xl focus:ring-2 focus:ring-[#3182F6]/20 transition-all placeholder:text-[#ADB5BD] text-[15px] font-medium"
            />
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-40 gap-4">
            <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
            <p className="text-gray-500 font-bold">울산의 축제 정보를 불러오고 있습니다...</p>
          </div>
        ) : error ? (
          <div className="text-center py-40">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-red-50 rounded-full mb-6 text-red-500">
              <RefreshCw className="w-10 h-10" />
            </div>
            <p className="text-xl font-bold text-gray-900 mb-4">{error}</p>
            <button 
              onClick={fetchFestivals}
              className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors"
            >
              다시 시도하기
            </button>
          </div>
        ) : filteredFestivals.length > 0 ? (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
          >
            <AnimatePresence mode='popLayout'>
              {filteredFestivals.map((festival) => (
                <FestivalCard 
                  key={festival.unqId} 
                  festival={festival} 
                  onClick={setSelectedFestival} 
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="text-center py-40 bg-gray-50 rounded-[40px] border-2 border-dashed border-gray-200">
            <p className="text-xl font-bold text-gray-400">검색 결과와 일치하는 축제가 없습니다.</p>
          </div>
        )}
      </main>

      <FestivalModal 
        festival={selectedFestival} 
        onClose={() => setSelectedFestival(null)} 
      />

      <footer className="bg-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xs">US</span>
              </div>
              <span className="text-2xl font-black tracking-tighter">ULSAN FEST</span>
            </div>
            <p className="text-gray-400 max-w-sm mb-8 font-medium">
              울산광역시의 풍부한 문화 자산을 전 세계에 알리기 위해 공공데이터를 활용한 웹 서비스입니다.
            </p>
            <div className="flex gap-4 text-xs font-bold text-gray-500">
              <span className="px-3 py-1 border border-gray-800 rounded-full">개인정보처리방침</span>
              <span className="px-3 py-1 border border-gray-800 rounded-full">데이터 출처: 공공데이터포털</span>
            </div>
          </div>
          <div className="text-left md:text-right">
            <p className="text-sm text-gray-500 mb-2">Developed with Passion for Ulsan</p>
            <p className="text-xs text-gray-600">© 2026 Ulsan Metropolitan City. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
