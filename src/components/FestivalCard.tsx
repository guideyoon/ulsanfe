import React from 'react';
import { MapPin, Calendar, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Festival } from '../types';

interface FestivalCardProps {
  festival: Festival;
  onClick: (festival: Festival) => void;
}

export const FestivalCard: React.FC<FestivalCardProps> = ({ festival, onClick }) => {
  // 토스 스타일의 감각적인 그라데이션 배경 세트
  const gradients = [
    'from-[#6253E1] to-[#04BEFE]',
    'from-[#AD33F1] to-[#F13381]',
    'from-[#F2709C] to-[#FF9472]',
    'from-[#43E97B] to-[#38F9D7]',
    'from-[#FA709A] to-[#FEE140]',
  ];
  
  const randomGradient = gradients[parseInt(festival.unqId) % gradients.length];

  // 이미지 URL 정제 및 프록시 시도
  const getImageUrl = (url: string | null | undefined) => {
    if (!url) return null;
    // URL에 프로토콜이 없는 경우 추가
    let cleanUrl = url.trim();
    if (cleanUrl.startsWith('//')) cleanUrl = 'http:' + cleanUrl;
    return `https://images.weserv.nl/?url=${encodeURIComponent(cleanUrl)}&w=600&h=400&fit=cover&errorimg=none`;
  };

  const [imgError, setImgError] = React.useState(false);
  const imageUrl = getImageUrl(festival.imageUrl);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-[28px] overflow-hidden border border-[#F2F4F6] hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] transition-all duration-400 cursor-pointer group"
      onClick={() => onClick(festival)}
    >
      <div className="relative h-52 bg-[#F9FAFB] overflow-hidden">
        {!imgError && imageUrl ? (
          <img 
            src={imageUrl} 
            alt={festival.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${randomGradient} opacity-90 flex items-center justify-center p-8`}>
            <div className="text-white/20 absolute inset-0 flex items-center justify-center overflow-hidden">
               <span className="text-9xl font-black rotate-12 select-none uppercase tracking-tighter">ULSAN</span>
            </div>
            <ImageIcon className="w-12 h-12 text-white opacity-40 z-10" />
          </div>
        )}
        
        <div className="absolute top-5 left-5">
          <span className="px-3 py-1.5 bg-white/95 backdrop-blur-md text-[#3182F6] text-[11px] font-black rounded-full shadow-sm">
            {festival.dvsn1Nm}
          </span>
        </div>
      </div>
      
      <div className="p-7">
        <h3 className="text-[20px] font-bold text-[#191F28] mb-3 line-clamp-1 group-hover:text-[#3182F6] transition-colors leading-tight">
          {festival.title}
        </h3>
        
        <div className="space-y-1.5 mb-6">
          <div className="flex items-center text-[#4E5968] text-[14px] font-medium">
            <Calendar className="w-4 h-4 mr-2 text-[#B0B8C1]" />
            {festival.fstvlBgngYmd.replace(/-/g, '.')} — {festival.fstvlEndYmd.replace(/-/g, '.')}
          </div>
          <div className="flex items-center text-[#4E5968] text-[14px] font-medium">
            <MapPin className="w-4 h-4 mr-2 text-[#B0B8C1]" />
            <span className="truncate">{festival.plc}</span>
          </div>
        </div>

        <div className="flex items-center text-[15px] font-bold text-[#3182F6] opacity-0 group-hover:opacity-100 transition-opacity">
          자세히 보기 <ChevronRight className="w-4 h-4 ml-0.5" />
        </div>
      </div>
    </motion.div>
  );
};
