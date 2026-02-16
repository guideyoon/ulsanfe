import React, { useEffect, useState } from 'react';
import { X, MapPin, Calendar, Phone, Globe, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Festival, FestivalFile } from '../types';
import { getFestivalFiles } from '../api';

interface FestivalModalProps {
  festival: Festival | null;
  onClose: () => void;
}

export const FestivalModal: React.FC<FestivalModalProps> = ({ festival, onClose }) => {
  const [files, setFiles] = useState<FestivalFile[]>([]);

  useEffect(() => {
    if (festival) {
      getFestivalFiles(festival.unqId).then(data => {
        setFiles(data);
      });
    } else {
      setFiles([]);
    }
  }, [festival]);

  if (!festival) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative bg-white w-full max-w-4xl max-h-[90vh] rounded-3xl overflow-hidden shadow-2xl flex flex-col"
        >
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/80 hover:bg-white rounded-full transition-colors z-10 shadow-md"
          >
            <X className="w-6 h-6 text-gray-900" />
          </button>

          <div className="overflow-y-auto">
            {/* Gallery Section */}
            <div className="h-72 md:h-96 bg-slate-900 relative">
              {files.length > 0 ? (
                <img 
                  src={files[0].fileUrl} 
                  alt={festival.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
                  <ImageIcon className="w-12 h-12 mb-2" />
                  <p>이미지가 없습니다</p>
                </div>
              )}
              <div className="absolute bottom-6 left-6 text-white z-20">
                <span className="px-3 py-1 bg-blue-600 rounded-full text-xs font-bold mb-2 inline-block">
                  {festival.dvsn1Nm}
                </span>
                <h2 className="text-3xl font-bold shadow-text">{festival.title}</h2>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            </div>

            <div className="p-8 md:p-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="md:col-span-2 space-y-8">
                  <section>
                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                      <span className="w-1.5 h-6 bg-blue-600 rounded-full mr-3" />
                      축제 소개
                    </h3>
                    <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">
                      {festival.intr}
                    </p>
                  </section>

                  <section>
                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                      <span className="w-1.5 h-6 bg-blue-600 rounded-full mr-3" />
                      상세 내용
                    </h3>
                    <div className="bg-gray-50 rounded-2xl p-6 text-gray-700 text-sm leading-loose overflow-x-auto">
                      <div dangerouslySetInnerHTML={{ __html: festival.cn }} />
                    </div>
                  </section>
                </div>

                <div className="space-y-6">
                  <div className="bg-blue-50 rounded-3xl p-8 space-y-6">
                    <h4 className="font-bold text-blue-900">안내 정보</h4>
                    
                    <div className="space-y-4">
                      <div className="flex gap-3">
                        <Calendar className="w-5 h-5 text-blue-600 shrink-0" />
                        <div>
                          <p className="text-xs text-blue-400 font-bold uppercase">기간</p>
                          <p className="text-sm text-blue-900">{festival.fstvlBgngYmd} ~ {festival.fstvlEndYmd}</p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <MapPin className="w-5 h-5 text-blue-600 shrink-0" />
                        <div>
                          <p className="text-xs text-blue-400 font-bold uppercase">장소</p>
                          <p className="text-sm text-blue-900">{festival.plc}</p>
                          <p className="text-xs text-blue-500 mt-1">{festival.roadNmAddr}</p>
                        </div>
                      </div>

                      {festival.rprsTelno && (
                        <div className="flex gap-3">
                          <Phone className="w-5 h-5 text-blue-600 shrink-0" />
                          <div>
                            <p className="text-xs text-blue-400 font-bold uppercase">문의처</p>
                            <p className="text-sm text-blue-900">{festival.rprsTelno}</p>
                          </div>
                        </div>
                      )}

                      {festival.hmpgAddr && (
                        <div className="flex gap-3">
                          <Globe className="w-5 h-5 text-blue-600 shrink-0" />
                          <div>
                            <p className="text-xs text-blue-400 font-bold uppercase">홈페이지</p>
                            <a 
                              href={festival.hmpgAddr} 
                              target="_blank" 
                              rel="noreferrer"
                              className="text-sm text-blue-700 hover:underline break-all"
                            >
                              방문하기
                            </a>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
